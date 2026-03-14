import { useState, useCallback, useEffect, lazy, Suspense } from 'react';
import { AnimatePresence } from 'framer-motion';
import GalaxyScene from './components/scene/GalaxyScene';
import LoadingScreen from './components/ui/LoadingScreen';
import ProfileBadge from './components/ui/ProfileBadge';
import CorePanel from './components/ui/CorePanel';
import AudioToggle from './components/ui/AudioToggle';
import PlanetNav from './components/ui/PlanetNav';
import SpaceshipCursor from './components/ui/SpaceshipCursor';
import EasterEgg from './components/ui/EasterEgg';
import { useAudio } from './hooks/useAudio';
import { useEasterEgg } from './hooks/useEasterEgg';

const AboutPanel = lazy(() => import('./components/planets/AboutPanel'));
const ProjectsPanel = lazy(() => import('./components/planets/ProjectsPanel'));
const SkillsPanel = lazy(() => import('./components/planets/SkillsPanel'));
const InternshipPanel = lazy(() => import('./components/planets/InternshipPanel'));
const CreatorPanel = lazy(() => import('./components/planets/CreatorPanel'));
const ContactPanel = lazy(() => import('./components/planets/ContactPanel'));
const FriendsPanel = lazy(() => import('./components/planets/FriendsPanel'));
const MemoriesPanel = lazy(() => import('./components/planets/MemoriesPanel'));

const PLANET_PANELS = {
  about: AboutPanel,
  projects: ProjectsPanel,
  skills: SkillsPanel,
  internship: InternshipPanel,
  creator: CreatorPanel,
  contact: ContactPanel,
  friends: FriendsPanel,
  memories: MemoriesPanel,
};

export default function App() {
  const [introComplete, setIntroComplete] = useState(false);
  const [activePlanet, setActivePlanet] = useState(null);
  const { playing, toggle: toggleAudio } = useAudio();
  const { triggered, showVision, reset: resetEasterEgg } = useEasterEgg();

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  const handlePlanetClick = useCallback((planet) => {
    setActivePlanet(planet);
  }, []);

  const handleBackToOrbit = useCallback(() => {
    setActivePlanet(null);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && activePlanet) {
        setActivePlanet(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePlanet]);

  const ActivePanel = activePlanet ? PLANET_PANELS[activePlanet.id] : null;

  return (
    <div className="w-full h-full relative" style={{ background: '#050816' }}>
      <LoadingScreen onComplete={handleIntroComplete} />

      {introComplete && (
        <>
          <GalaxyScene
            onPlanetClick={handlePlanetClick}
            activePlanet={activePlanet}
            introComplete={introComplete}
          />

          <ProfileBadge />

          <AnimatePresence>
            {!activePlanet && <CorePanel visible={!activePlanet} />}
          </AnimatePresence>

          <PlanetNav
            activePlanet={activePlanet}
            onPlanetClick={handlePlanetClick}
            onBackToOrbit={handleBackToOrbit}
          />

          <AnimatePresence mode="wait">
            {ActivePanel && (
              <Suspense fallback={null}>
                <ActivePanel key={activePlanet.id} />
              </Suspense>
            )}
          </AnimatePresence>

          <AudioToggle playing={playing} onToggle={toggleAudio} />
          <SpaceshipCursor />
        </>
      )}

      <EasterEgg
        triggered={triggered}
        showVision={showVision}
        onReset={resetEasterEgg}
      />
    </div>
  );
}
