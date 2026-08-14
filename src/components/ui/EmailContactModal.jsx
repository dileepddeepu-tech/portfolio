import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelope, FaCopy, FaCheck, FaTimes } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';

export default function EmailContactModal({ isOpen, onClose, email }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleGmail = () => {
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`, '_blank', 'noopener,noreferrer');
    onClose();
  };

  const handleDefaultMail = () => {
    window.location.href = `mailto:${email}`;
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-light-border dark:border-dark-border bg-white/90 dark:bg-slate-900/90 p-6 shadow-2xl backdrop-blur-md z-10"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full text-light-muted dark:text-dark-muted hover:bg-black/5 dark:hover:bg-white/5 hover:text-light-text dark:hover:text-dark-text transition-colors"
              aria-label="Close modal"
            >
              <FaTimes className="w-4 h-4" />
            </button>

            {/* Header */}
            <div className="flex flex-col items-center text-center mt-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-accent-primary/10 flex items-center justify-center text-accent-primary mb-4">
                <FaEnvelope className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-sans text-light-text dark:text-dark-text">
                How would you like to email?
              </h3>
              <p className="text-sm font-mono text-accent-secondary mt-1 select-all">
                {email}
              </p>
            </div>

            {/* Options List */}
            <div className="flex flex-col gap-3.5">
              {/* Option 1: Gmail */}
              <button
                onClick={handleGmail}
                className="flex items-center justify-between w-full p-4 rounded-2xl border border-light-border dark:border-dark-border bg-white dark:bg-slate-900 hover:border-red-500/40 hover:bg-red-500/5 dark:hover:bg-red-500/5 transition-all group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <SiGmail className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-bold text-light-text dark:text-dark-text">Send via Gmail</p>
                    <p className="text-xs text-light-muted dark:text-dark-muted">Opens in a new browser tab</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded bg-red-500/10 text-red-500 uppercase tracking-wider">
                  Web Mail
                </span>
              </button>

              {/* Option 2: Default Mail */}
              <button
                onClick={handleDefaultMail}
                className="flex items-center justify-between w-full p-4 rounded-2xl border border-light-border dark:border-dark-border bg-white dark:bg-slate-900 hover:border-accent-primary/40 hover:bg-accent-primary/5 dark:hover:bg-accent-primary/5 transition-all group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-accent-primary/10 text-accent-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FaEnvelope className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-bold text-light-text dark:text-dark-text">Default Mail Client</p>
                    <p className="text-xs text-light-muted dark:text-dark-muted">Outlook, Mail app, or default handler</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded bg-accent-primary/10 text-accent-primary uppercase tracking-wider">
                  App
                </span>
              </button>

              {/* Option 3: Copy */}
              <button
                onClick={handleCopy}
                className="flex items-center justify-between w-full p-4 rounded-2xl border border-light-border dark:border-dark-border bg-white dark:bg-slate-900 hover:border-accent-secondary/40 hover:bg-accent-secondary/5 dark:hover:bg-accent-secondary/5 transition-all group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-accent-secondary/10 text-accent-secondary flex items-center justify-center group-hover:scale-110 transition-transform">
                    {copied ? <FaCheck className="w-5 h-5 text-emerald-500 animate-bounce" /> : <FaCopy className="w-5 h-5" />}
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-bold text-light-text dark:text-dark-text">
                      {copied ? 'Copied Email!' : 'Copy Email Address'}
                    </p>
                    <p className="text-xs text-light-muted dark:text-dark-muted">Copy to clipboard for other apps</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded bg-accent-secondary/10 text-accent-secondary uppercase tracking-wider">
                  Copy
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
