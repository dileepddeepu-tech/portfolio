import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';
import SectionTitle from './ui/SectionTitle';
import { educationTimeline } from '../data/portfolioData';

const renderFormattedText = (text) => {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-light-text dark:text-dark-text">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
};

export default function Education() {
  return (
    <section id="education" className="py-24 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        <SectionTitle
          title="Academic"
          highlight="Education"
          subtitle="My educational journey from school to engineering, building a strong foundation in computer science."
        />

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-primary to-accent-cyan hidden sm:block" />

          <div className="flex flex-col gap-8">
            {educationTimeline.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="relative flex gap-6 sm:gap-8"
              >
                <div className="hidden sm:flex flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-tr from-accent-primary to-accent-secondary items-center justify-center z-10 glow-blue">
                  <FaGraduationCap className="w-6 h-6 text-white" />
                </div>

                <motion.div
                  whileHover={{ scale: 1.02, y: -4 }}
                  className="flex-1 p-6 md:p-8 rounded-2xl glassmorphism border border-light-border dark:border-dark-border hover:border-accent-primary/30 transition-all"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <h3 className="text-lg md:text-xl font-bold text-light-text dark:text-dark-text">
                      {item.degree}
                    </h3>
                    <span className="text-xs font-mono font-bold text-accent-cyan bg-accent-cyan/10 px-3 py-1 rounded-full border border-accent-cyan/20">
                      {item.status}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-accent-primary">{item.institution}</p>
                  <p className="text-xs text-light-muted dark:text-dark-muted mt-1">{item.university}</p>
                  <p className="text-xs font-mono text-accent-secondary mt-2">{item.duration}</p>
                  <p className="text-sm text-light-muted dark:text-dark-muted mt-4 leading-relaxed">{renderFormattedText(item.description)}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
