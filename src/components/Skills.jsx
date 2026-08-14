import { motion } from 'framer-motion';
import SectionTitle from './ui/SectionTitle';
import GradientBlobs from './ui/GradientBlobs';
import { skillsCategories } from '../data/portfolioData';
import { staggerContainer, slideUp } from '../animations/variants';

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <GradientBlobs />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionTitle
          title="Technical & Soft"
          highlight="Skills"
          subtitle="A comprehensive overview of my programming languages, frontend/backend stack, databases, and development tools."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="flex flex-col gap-10"
        >
          {skillsCategories.map((category) => (
            <motion.div key={category.title} variants={slideUp} className="mb-4">
              <h3 className="text-xl font-bold text-light-text dark:text-dark-text mb-6 flex items-center gap-3">
                <span className="w-8 h-1 bg-gradient-to-r from-accent-primary to-accent-secondary rounded-full" />
                {category.title}
              </h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
                {category.skills.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={skill.name}
                      whileHover={{ y: -6, scale: 1.02 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                      className="group relative flex flex-col items-center justify-center p-5 rounded-2xl glassmorphism border border-light-border dark:border-dark-border hover:border-accent-primary/30 transition-all glow-blue bg-light-bg/10 dark:bg-dark-bg/10"
                    >
                      {/* Hover background gradient glow */}
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-accent-primary/5 via-accent-secondary/0 to-accent-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                      {/* Icon container */}
                      <div className="p-3.5 rounded-2xl bg-light-bg/40 dark:bg-dark-bg/30 border border-light-border/20 dark:border-dark-border/10 group-hover:scale-105 group-hover:bg-light-bg/70 dark:group-hover:bg-dark-bg/60 transition-all duration-300">
                        <Icon className="w-7 h-7" style={{ color: skill.color }} />
                      </div>

                      {/* Skill Name */}
                      <span className="text-sm font-semibold tracking-wide text-light-muted dark:text-dark-muted group-hover:text-light-text dark:group-hover:text-white transition-colors duration-300 text-center mt-3">
                        {skill.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
