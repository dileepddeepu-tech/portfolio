import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { personalInfo, footerLinks } from '../data/portfolioData';

const socialIcons = [
  { icon: FaGithub, url: 'https://github.com', label: 'GitHub' },
  { icon: FaLinkedin, url: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: SiLeetcode, url: 'https://leetcode.com', label: 'LeetCode' },
  { icon: FaEnvelope, url: `mailto:${personalInfo.email}`, label: 'Email' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative py-16 border-t border-light-border dark:border-dark-border bg-white/10 dark:bg-slate-950/30 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center md:items-start text-center md:text-left"
          >
            <a href="#hero" className="flex items-center gap-1.5">
              <span className="text-2xl font-black tracking-tight text-gradient">
                {personalInfo.name.toUpperCase()}
              </span>
            </a>
            <p className="text-sm text-light-muted dark:text-dark-muted mt-2 max-w-xs">
              {personalInfo.subtitle} — Building scalable solutions with Java, Spring Boot & React.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-center"
          >
            <h4 className="text-sm font-bold uppercase tracking-wider text-light-text dark:text-dark-text mb-4">Quick Links</h4>
            <div className="flex flex-wrap justify-center gap-4">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-light-muted dark:text-dark-muted hover:text-accent-primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center md:items-end"
          >
            <h4 className="text-sm font-bold uppercase tracking-wider text-light-text dark:text-dark-text mb-4">Connect</h4>
            <div className="flex gap-3">
              {socialIcons.map(({ icon: Icon, url, label }) => (
                <motion.a
                  key={label}
                  href={url}
                  target={url.startsWith('mailto:') ? '_self' : '_blank'}
                  rel={url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  whileHover={{ y: -3, scale: 1.15 }}
                  aria-label={label}
                  className="p-3 rounded-xl glassmorphism border border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted hover:text-accent-primary hover:border-accent-primary/40 transition-all"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="border-t border-light-border dark:border-dark-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-light-muted dark:text-dark-muted font-mono">
            &copy; {year} {personalInfo.name}. All rights reserved.
          </p>
          <p className="text-xs text-light-muted dark:text-dark-muted flex items-center gap-1.5">
            Crafted with <FaHeart className="w-3 h-3 text-accent-pink" /> using React, Tailwind & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
