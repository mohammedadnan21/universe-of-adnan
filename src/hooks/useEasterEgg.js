import { useState, useEffect, useCallback } from 'react';

export function useEasterEgg() {
  const [triggered, setTriggered] = useState(false);
  const [showVision, setShowVision] = useState(false);
  const [buffer, setBuffer] = useState('');

  const handleKeyPress = useCallback((e) => {
    if (triggered) return;
    const key = e.key.toLowerCase();
    const newBuffer = (buffer + key).slice(-5);
    setBuffer(newBuffer);
    if (newBuffer === 'adnan') {
      setTriggered(true);
      setTimeout(() => setShowVision(true), 2000);
    }
  }, [buffer, triggered]);

  useEffect(() => {
    window.addEventListener('keypress', handleKeyPress);
    return () => window.removeEventListener('keypress', handleKeyPress);
  }, [handleKeyPress]);

  const reset = () => {
    setTriggered(false);
    setShowVision(false);
    setBuffer('');
  };

  return { triggered, showVision, reset };
}
