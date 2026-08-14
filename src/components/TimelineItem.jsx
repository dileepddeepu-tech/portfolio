import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';

export default function TimelineItem({ item, index }) {
  const { degree, institution, duration, status, description } = item;

  return (
    <div className="relative pl-8 pb-10 last:pb-0 group">
      {/* Vertical line connector */}
      <div className="absolute left-[15px] top-2 bottom-0 w-[2px] bg-gray-200 dark:bg-slate-800 group-last:hidden" />
      
      {/* Timeline Bullet Node */}
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ delay: index * 0.1, duration: 0.3 }}
        className="absolute left-0 top-1.5 w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-r from-accent-primary to-accent-secondary text-white shadow-md shadow-accent-primary/20 z-10"
      >
        <FaGraduationCap className="w-4 h-4" />
      </motion.div>

      {/* Card Content */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ delay: index * 0.1 + 0.1, duration: 0.4 }}
        className="glassmorphism rounded-2xl p-6 transition-all duration-300 hover:border-accent-primary/30"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3">
          <div>
            <h3 className="text-lg font-bold font-sans text-light-text dark:text-dark-text group-hover:text-accent-primary transition-colors">
              {degree}
            </h3>
            <p className="text-sm font-semibold font-sans text-accent-primary">
              {institution}
            </p>
          </div>
          <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-indigo-50 dark:bg-indigo-950/30 text-accent-primary border border-indigo-100 dark:border-indigo-900/50 self-start md:self-center">
            {duration}
          </span>
        </div>
        
        {status && (
          <p className="text-xs font-semibold font-mono text-accent-secondary mb-3">
            {status}
          </p>
        )}
        
        <p className="text-sm text-light-muted dark:text-dark-muted font-sans leading-relaxed">
          {description}
        </p>
      </motion.div>
    </div>
  );
}
