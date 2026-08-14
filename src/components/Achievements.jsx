import { motion } from 'framer-motion';
import SectionTitle from './ui/SectionTitle';
import { achievementsData } from '../data/portfolioData';
import { staggerContainer, scaleIn } from '../animations/variants';

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle
          title="My"
          highlight="Achievements"
          subtitle="Hackathons, coding competitions, workshops, certifications, and badges that highlight my journey."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {achievementsData.map((item, idx) => (
            <motion.div
              key={idx}
              variants={scaleIn}
              whileHover={{ y: -8, scale: 1.02 }}
              className="p-6 rounded-2xl glassmorphism border border-light-border dark:border-dark-border hover:border-accent-primary/30 hover:glow-purple transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-3xl group-hover:scale-110 transition-transform">{item.badge}</span>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-accent-primary bg-accent-primary/10 px-2 py-1 rounded-full">
                  {item.category}
                </span>
              </div>
              <h3 className="text-lg font-bold text-light-text dark:text-dark-text group-hover:text-accent-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-xs font-mono text-accent-secondary mt-1">{item.date}</p>
              <p className="text-sm text-light-muted dark:text-dark-muted mt-3 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
