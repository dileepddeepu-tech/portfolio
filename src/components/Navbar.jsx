import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import ThemeToggle from './ThemeToggle';
import { navLinks, personalInfo } from '../data/portfolioData';
import useActiveSection from '../hooks/useActiveSection';

const sectionIds = navLinks.map((l) => l.href.replace('#', ''));

export default function Navbar({ darkMode, toggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-nav py-3 shadow-lg shadow-black/5' : 'bg-transparent py-5'
      }`}
    >
      {/* Scroll progress bar */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gray-200/20 dark:bg-slate-800/50">
        <motion.div
          className="h-full bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-cyan"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2 group">
          <span className="text-xl md:text-2xl font-black tracking-tight text-gradient">
            {personalInfo.name.split(' ')[0].toUpperCase()} D.
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan group-hover:scale-150 transition-transform" />
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-6">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-accent-primary'
                        : 'text-light-text/70 dark:text-dark-text/70 hover:text-accent-primary'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="activeNav"
                        className="absolute bottom-0 left-3 right-3 h-0.5 bg-gradient-to-r from-accent-primary to-accent-secondary rounded-full"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="w-px h-5 bg-light-border dark:bg-dark-border" />
          <ThemeToggle darkMode={darkMode} toggleTheme={toggleTheme} />
        </nav>

        {/* Mobile controls */}
        <div className="flex lg:hidden items-center gap-3">
          <ThemeToggle darkMode={darkMode} toggleTheme={toggleTheme} />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2.5 rounded-xl glassmorphism border border-light-border dark:border-dark-border hover:text-accent-primary transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <FaTimes className="w-5 h-5" /> : <FaBars className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden glass-nav border-t border-light-border dark:border-dark-border overflow-hidden"
          >
            <ul className="px-6 py-6 flex flex-col gap-1">
              {navLinks.map((link, idx) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block py-3 px-4 rounded-xl text-base font-semibold text-light-text/80 dark:text-dark-text/80 hover:text-accent-primary hover:bg-accent-primary/5 transition-all"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
