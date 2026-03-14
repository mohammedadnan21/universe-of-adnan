import { useState, useRef, useEffect, useCallback } from 'react';

// All frequencies derived from A4 = 432Hz tuning
const A4 = 432;
const note = (semitonesFromA4) => A4 * Math.pow(2, semitonesFromA4 / 12);

const FREQ = {
  C2: note(-33),   // 64.22 Hz
  G2: note(-26),   // 96.22 Hz
  C3: note(-21),   // 128.43 Hz
  A3: note(-12),   // 216 Hz
  E4: note(-5),    // 323.63 Hz
  A4: 432,         // 432 Hz
  B4: note(2),     // 484.90 Hz
  E5: note(7),     // 647.27 Hz
};

const ALPHA_HZ = 10; // Alpha brainwave: 8-12 Hz, 10Hz is the sweet spot

export function useAudio() {
  const [playing, setPlaying] = useState(false);
  const nodesRef = useRef(null);
  const masterRef = useRef(null);
  const ctxRef = useRef(null);

  useEffect(() => {
    return () => {
      if (nodesRef.current) {
        nodesRef.current.forEach((n) => {
          try { n.stop?.(); } catch {}
          try { n.disconnect?.(); } catch {}
        });
      }
      if (ctxRef.current && ctxRef.current.state !== 'closed') {
        ctxRef.current.close();
      }
    };
  }, []);

  const startAmbient = useCallback(() => {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioContext();
    ctxRef.current = ctx;
    if (ctx.state === 'suspended') ctx.resume();

    const nodes = [];
    const master = ctx.createGain();
    master.gain.setValueAtTime(0, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0.35, ctx.currentTime + 4);
    master.connect(ctx.destination);
    masterRef.current = master;

    // --- PRIMARY ALPHA BINAURAL LAYER (432Hz) ---
    // Left ear: 432Hz, Right ear: 442Hz → 10Hz alpha beat
    const binMerger = ctx.createChannelMerger(2);
    const binGain = ctx.createGain();
    binGain.gain.value = 0.06;
    binMerger.connect(binGain);
    binGain.connect(master);

    const alphaL = ctx.createOscillator();
    alphaL.type = 'sine';
    alphaL.frequency.value = FREQ.A4;
    const alphaR = ctx.createOscillator();
    alphaR.type = 'sine';
    alphaR.frequency.value = FREQ.A4 + ALPHA_HZ;

    const alphaLGain = ctx.createGain();
    alphaLGain.gain.value = 1;
    const alphaRGain = ctx.createGain();
    alphaRGain.gain.value = 1;

    alphaL.connect(alphaLGain);
    alphaLGain.connect(binMerger, 0, 0);
    alphaR.connect(alphaRGain);
    alphaRGain.connect(binMerger, 0, 1);
    alphaL.start();
    alphaR.start();
    nodes.push(alphaL, alphaR);

    // --- SECOND ALPHA LAYER (216Hz / A3) — deeper octave ---
    // L: 216Hz, R: 226Hz → same 10Hz alpha beat, lower register
    const binMerger2 = ctx.createChannelMerger(2);
    const binGain2 = ctx.createGain();
    binGain2.gain.value = 0.045;
    binMerger2.connect(binGain2);
    binGain2.connect(master);

    const alphaL2 = ctx.createOscillator();
    alphaL2.type = 'sine';
    alphaL2.frequency.value = FREQ.A3;
    const alphaR2 = ctx.createOscillator();
    alphaR2.type = 'sine';
    alphaR2.frequency.value = FREQ.A3 + ALPHA_HZ;

    alphaL2.connect(binMerger2, 0, 0);
    alphaR2.connect(binMerger2, 0, 1);
    alphaL2.start();
    alphaR2.start();
    nodes.push(alphaL2, alphaR2);

    // --- DEEP FOUNDATION DRONE (C2 in 432Hz tuning) ---
    const drone = ctx.createOscillator();
    drone.type = 'sine';
    drone.frequency.value = FREQ.C2;
    const droneGain = ctx.createGain();
    droneGain.gain.value = 0.1;
    const droneFilter = ctx.createBiquadFilter();
    droneFilter.type = 'lowpass';
    droneFilter.frequency.value = 180;
    droneFilter.Q.value = 0.7;
    drone.connect(droneFilter);
    droneFilter.connect(droneGain);
    droneGain.connect(master);
    drone.start();
    nodes.push(drone);

    // --- PERFECT FIFTH DRONE (G2 in 432Hz) ---
    const drone2 = ctx.createOscillator();
    drone2.type = 'sine';
    drone2.frequency.value = FREQ.G2;
    const drone2Gain = ctx.createGain();
    drone2Gain.gain.value = 0.06;
    const drone2Filter = ctx.createBiquadFilter();
    drone2Filter.type = 'lowpass';
    drone2Filter.frequency.value = 220;
    drone2.connect(drone2Filter);
    drone2Filter.connect(drone2Gain);
    drone2Gain.connect(master);
    drone2.start();
    nodes.push(drone2);

    // --- C3 SUB-HARMONIC PAD ---
    const drone3 = ctx.createOscillator();
    drone3.type = 'sine';
    drone3.frequency.value = FREQ.C3;
    const drone3Gain = ctx.createGain();
    drone3Gain.gain.value = 0.035;
    drone3.connect(drone3Gain);
    drone3Gain.connect(master);
    drone3.start();
    nodes.push(drone3);

    // --- SLOW BREATHING LFOS ---
    // 7-second breath on main drone
    const lfo1 = ctx.createOscillator();
    lfo1.type = 'sine';
    lfo1.frequency.value = 1 / 7;
    const lfo1Depth = ctx.createGain();
    lfo1Depth.gain.value = 0.025;
    lfo1.connect(lfo1Depth);
    lfo1Depth.connect(droneGain.gain);
    lfo1.start();
    nodes.push(lfo1);

    // 12-second breath on fifth
    const lfo2 = ctx.createOscillator();
    lfo2.type = 'sine';
    lfo2.frequency.value = 1 / 12;
    const lfo2Depth = ctx.createGain();
    lfo2Depth.gain.value = 0.015;
    lfo2.connect(lfo2Depth);
    lfo2Depth.connect(drone2Gain.gain);
    lfo2.start();
    nodes.push(lfo2);

    // 20-second breath on binaural layer
    const lfo3 = ctx.createOscillator();
    lfo3.type = 'sine';
    lfo3.frequency.value = 1 / 20;
    const lfo3Depth = ctx.createGain();
    lfo3Depth.gain.value = 0.015;
    lfo3.connect(lfo3Depth);
    lfo3Depth.connect(binGain.gain);
    lfo3.start();
    nodes.push(lfo3);

    // --- HIGH SHIMMER (E5 in 432Hz tuning) ---
    const shimmer = ctx.createOscillator();
    shimmer.type = 'sine';
    shimmer.frequency.value = FREQ.E5;
    const shimmerGain = ctx.createGain();
    shimmerGain.gain.value = 0.005;
    const shimmerFilter = ctx.createBiquadFilter();
    shimmerFilter.type = 'bandpass';
    shimmerFilter.frequency.value = FREQ.E5;
    shimmerFilter.Q.value = 4;
    shimmer.connect(shimmerFilter);
    shimmerFilter.connect(shimmerGain);
    shimmerGain.connect(master);
    shimmer.start();
    nodes.push(shimmer);

    // 30-second shimmer fade
    const shimmerLfo = ctx.createOscillator();
    shimmerLfo.type = 'sine';
    shimmerLfo.frequency.value = 1 / 30;
    const shimmerLfoDepth = ctx.createGain();
    shimmerLfoDepth.gain.value = 0.005;
    shimmerLfo.connect(shimmerLfoDepth);
    shimmerLfoDepth.connect(shimmerGain.gain);
    shimmerLfo.start();
    nodes.push(shimmerLfo);

    // --- SECOND SHIMMER (B4 in 432Hz) ---
    const shimmer2 = ctx.createOscillator();
    shimmer2.type = 'sine';
    shimmer2.frequency.value = FREQ.B4;
    const shimmer2Gain = ctx.createGain();
    shimmer2Gain.gain.value = 0.004;
    shimmer2.connect(shimmer2Gain);
    shimmer2Gain.connect(master);
    shimmer2.start();
    nodes.push(shimmer2);

    const shimmer2Lfo = ctx.createOscillator();
    shimmer2Lfo.type = 'sine';
    shimmer2Lfo.frequency.value = 1 / 25;
    const shimmer2LfoDepth = ctx.createGain();
    shimmer2LfoDepth.gain.value = 0.004;
    shimmer2Lfo.connect(shimmer2LfoDepth);
    shimmer2LfoDepth.connect(shimmer2Gain.gain);
    shimmer2Lfo.start();
    nodes.push(shimmer2Lfo);

    // --- COSMIC WIND (brownian noise, heavily filtered) ---
    const noiseLen = ctx.sampleRate * 4;
    const noiseBuffer = ctx.createBuffer(2, noiseLen, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = noiseBuffer.getChannelData(ch);
      let prev = 0;
      for (let i = 0; i < noiseLen; i++) {
        const white = Math.random() * 2 - 1;
        prev = (prev + 0.02 * white) / 1.02;
        data[i] = prev * 3.5;
      }
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.02;
    const noiseLp = ctx.createBiquadFilter();
    noiseLp.type = 'lowpass';
    noiseLp.frequency.value = 350;
    noiseLp.Q.value = 0.5;
    const noiseHp = ctx.createBiquadFilter();
    noiseHp.type = 'highpass';
    noiseHp.frequency.value = 30;
    noise.connect(noiseHp);
    noiseHp.connect(noiseLp);
    noiseLp.connect(noiseGain);
    noiseGain.connect(master);
    noise.start();
    nodes.push(noise);

    // Slow filter sweep on wind
    const noiseLfo = ctx.createOscillator();
    noiseLfo.type = 'sine';
    noiseLfo.frequency.value = 1 / 25;
    const noiseLfoDepth = ctx.createGain();
    noiseLfoDepth.gain.value = 120;
    noiseLfo.connect(noiseLfoDepth);
    noiseLfoDepth.connect(noiseLp.frequency);
    noiseLfo.start();
    nodes.push(noiseLfo);

    nodesRef.current = nodes;
  }, []);

  const toggle = useCallback(() => {
    if (playing) {
      if (ctxRef.current && masterRef.current) {
        const ctx = ctxRef.current;
        masterRef.current.gain.linearRampToValueAtTime(0, ctx.currentTime + 2);
        setTimeout(() => {
          if (nodesRef.current) {
            nodesRef.current.forEach((n) => {
              try { n.stop?.(); } catch {}
            });
            nodesRef.current = null;
          }
          if (ctxRef.current && ctxRef.current.state !== 'closed') {
            ctxRef.current.close();
            ctxRef.current = null;
          }
          masterRef.current = null;
        }, 2200);
      }
      setPlaying(false);
    } else {
      startAmbient();
      setPlaying(true);
    }
  }, [playing, startAmbient]);

  return { playing, toggle };
}
