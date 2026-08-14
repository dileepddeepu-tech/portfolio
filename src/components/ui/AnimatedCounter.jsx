import { motion } from 'framer-motion';
import useCounter from '../../hooks/useCounter';

/** Animated stat counter for About section */
export default function AnimatedCounter({ value, label }) {
  const { ref, count } = useCounter(value, 2000);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={{ y: -4, scale: 1.03 }}
      className="p-5 rounded-2xl glassmorphism border border-light-border dark:border-dark-border text-center group hover:border-accent-primary/40 transition-all"
    >
      <p className="text-2xl md:text-3xl font-black font-sans text-gradient-cyan group-hover:scale-105 transition-transform">
        {count === '0' && String(value).match(/^\d/) ? '0' : count || value}
      </p>
      <p className="text-xs font-medium text-light-muted dark:text-dark-muted mt-2 uppercase tracking-wider">
        {label}
      </p>
    </motion.div>
  );
}
