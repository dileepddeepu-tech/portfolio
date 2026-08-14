import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Certificates from './components/Certificates';
import CodingProfiles from './components/CodingProfiles';
import Contact from './components/Contact';
import Footer from './components/Footer';

import LoadingScreen from './components/ui/LoadingScreen';
import CursorGlow from './components/ui/CursorGlow';
import BackToTop from './components/ui/BackToTop';
import GradientBlobs from './components/ui/GradientBlobs';
import EmailContactModal from './components/ui/EmailContactModal';
import { personalInfo } from './data/portfolioData';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [emailModalOpen, setEmailModalOpen] = useState(false);

  // Catch clicks on any mailto links to show the choice modal
  useEffect(() => {
    const handleMailtoClick = (e) => {
      const anchor = e.target.closest('a');
      if (anchor && anchor.getAttribute('href')?.startsWith('mailto:')) {
        e.preventDefault();
        setEmailModalOpen(true);
      }
    };
    document.addEventListener('click', handleMailtoClick);
    return () => document.removeEventListener('click', handleMailtoClick);
  }, []);

  // Theme initialization
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  // Loading screen
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  // Scroll-to-top visibility
  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-light-bg text-light-text dark:bg-dark-bg dark:text-dark-text transition-colors duration-300">
      {/* Global animated background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-gradient-premium dark:opacity-100 opacity-0 transition-opacity" />
        <GradientBlobs />
      </div>

      <CursorGlow />

      {/* Loading screen */}
      <AnimatePresence>{loading && <LoadingScreen />}</AnimatePresence>

      {/* Main content */}
      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative z-10"
        >
          <Navbar darkMode={darkMode} toggleTheme={() => setDarkMode(!darkMode)} />

          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Education />
            <Achievements />
            <Certificates />
            <CodingProfiles />
            <Contact />
          </main>

          <Footer />
          <BackToTop visible={showScrollTop} />
          <EmailContactModal
            isOpen={emailModalOpen}
            onClose={() => setEmailModalOpen(false)}
            email={personalInfo.email}
          />
        </motion.div>
      )}
    </div>
  );
}
