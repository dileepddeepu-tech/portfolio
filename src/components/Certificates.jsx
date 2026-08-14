import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaExpand } from 'react-icons/fa';
import SectionTitle from './ui/SectionTitle';
import { certificatesData } from '../data/portfolioData';

export default function Certificates() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <section id="certificates" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle
          title="My"
          highlight="Certificates"
          subtitle="Professional certifications and courses that validate my technical expertise."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificatesData.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              onClick={() => setLightbox(cert)}
              className="group cursor-pointer rounded-2xl overflow-hidden glassmorphism border border-light-border dark:border-dark-border hover:border-accent-primary/30 transition-all"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/90 via-dark-bg/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                  <span className="flex items-center gap-2 text-sm font-semibold text-white bg-accent-primary/80 px-4 py-2 rounded-full backdrop-blur-sm">
                    <FaExpand className="w-3 h-3" /> View Certificate
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-base font-bold text-light-text dark:text-dark-text group-hover:text-accent-primary transition-colors">
                  {cert.title}
                </h3>
                <p className="text-sm text-accent-secondary mt-1">{cert.issuer}</p>
                <p className="text-xs font-mono text-light-muted dark:text-dark-muted mt-1">{cert.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full rounded-2xl overflow-hidden glassmorphism border border-dark-border"
            >
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-dark-bg/80 text-white hover:bg-accent-primary transition-colors"
                aria-label="Close lightbox"
              >
                <FaTimes className="w-4 h-4" />
              </button>
              <img src={lightbox.image} alt={lightbox.title} className="w-full aspect-video object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-bold text-white">{lightbox.title}</h3>
                <p className="text-accent-secondary mt-1">{lightbox.issuer}</p>
                <p className="text-sm text-dark-muted mt-1">{lightbox.date}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
