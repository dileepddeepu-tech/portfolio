import { motion } from 'framer-motion';
import { personalInfo } from '../../data/portfolioData';

/** Premium loading screen */
export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-dark-bg"
    >
      <div className="absolute inset-0 bg-gradient-animated opacity-80" />
      <div className="absolute w-72 h-72 bg-accent-primary/20 rounded-full blur-3xl animate-pulse-slow" />

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative flex flex-col items-center gap-8"
      >
        <div className="relative">
          <div className="w-20 h-20 rounded-full border-4 border-accent-primary/20 border-t-accent-primary animate-spin" />
          <div className="absolute inset-2 rounded-full border-2 border-accent-secondary/20 border-b-accent-secondary animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
        </div>

        <div className="text-center">
          <h1 className="text-2xl md:text-3xl font-black font-sans tracking-widest text-gradient">
            {personalInfo.name.toUpperCase()}
          </h1>
          <p className="text-xs font-mono tracking-[0.3em] text-dark-muted mt-3">
            LOADING PORTFOLIO...
          </p>
        </div>

        <div className="w-48 h-1 bg-slate-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
            className="h-full bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-cyan rounded-full"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
