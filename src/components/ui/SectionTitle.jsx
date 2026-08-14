import { motion } from 'framer-motion';

/** Reusable animated section heading */
export default function SectionTitle({ title, highlight, subtitle }) {
  return (
    <div className="text-center mb-16">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-sans text-light-text dark:text-dark-text"
      >
        {title} <span className="text-gradient">{highlight}</span>
      </motion.h2>
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: 80 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="h-1 bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-cyan mx-auto mt-4 rounded-full"
      />
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-sm md:text-base text-light-muted dark:text-dark-muted font-sans mt-4 max-w-2xl mx-auto leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
