import { motion } from 'framer-motion';

/** Animated skill progress bar */
export default function ProgressBar({ name, percentage, icon: Icon, color, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      whileHover={{ scale: 1.02 }}
      className="group p-4 rounded-xl glassmorphism border border-light-border dark:border-dark-border hover:border-accent-primary/30 transition-all"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          {Icon && (
            <div
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800/80 group-hover:scale-110 transition-transform"
              style={{ color }}
            >
              <Icon className="w-4 h-4" />
            </div>
          )}
          <span className="text-sm font-semibold text-light-text dark:text-dark-text">{name}</span>
        </div>
        <span className="text-xs font-mono font-bold text-accent-primary">{percentage}%</span>
      </div>
      <div className="w-full h-2 bg-gray-200 dark:bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: delay + 0.2, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-cyan"
        />
      </div>
    </motion.div>
  );
}
