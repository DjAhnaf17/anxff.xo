import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import GitHubSection from './components/GitHubSection';
import CommandPalette from './components/CommandPalette';
import Footer from './components/Footer';

import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import Terminal from './components/Terminal';
import BootLoader from './components/BootLoader';
import ResumeDrawer from './components/ResumeDrawer';
import ChatWidget from './components/ChatWidget';

function App() {
  // Play the intro once per browser session; skip it for reduced-motion users.
  const [isBooting, setIsBooting] = useState(
    () =>
      !sessionStorage.getItem('intro-seen') &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const finishBoot = useCallback(() => {
    sessionStorage.setItem('intro-seen', '1');
    setIsBooting(false);
  }, []);

  // Warm up the heavy 3D chunk while the intro plays.
  useEffect(() => {
    import('./components/Hero3DModel');
  }, []);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') ?? 'dark');

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-bs-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  }, []);
  const openResume = useCallback(() => setIsResumeOpen(true), []);

  // Global reading progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });


  return (
    <>
      {/* Global Scroll Bar */}
      <motion.div
        className="position-fixed top-0 start-0 z-3"
        style={{ scaleX, height: "4px", backgroundColor: "var(--accent-neon)", transformOrigin: "0%", width: "100%" }}
      />

      <AnimatePresence>
        {isBooting && <BootLoader onComplete={finishBoot} />}
      </AnimatePresence>

      {!isBooting && (
        <div className="App min-vh-100 position-relative">
          <div className="ambient-bg" />
          <CustomCursor />
          <CommandPalette open={isPaletteOpen} setOpen={setIsPaletteOpen} openResume={openResume} toggleTheme={toggleTheme} />
          <Terminal />
          <ChatWidget />
          <ResumeDrawer isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
          <Navbar openResume={openResume} openPalette={() => setIsPaletteOpen(true)} theme={theme} toggleTheme={toggleTheme} />
          <main>
            <HeroSection openResume={openResume} />
            <AboutSection />
            <ExperienceSection />
            <ProjectsSection />
            <GitHubSection />
            <ContactSection />
          </main>
          <Footer />
        </div>
      )}
    </>
  );
}

export default App;
