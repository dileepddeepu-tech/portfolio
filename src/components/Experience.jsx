import { motion } from 'framer-motion';
import SectionTitle from './ui/SectionTitle';
import { experienceTimeline } from '../data/portfolioData';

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

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6">
        <SectionTitle
          title="My"
          highlight="Experience"
          subtitle="Internships, hackathons, workshops, and certifications that shaped my journey as a developer."
        />

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-primary via-accent-secondary to-accent-cyan md:-translate-x-1/2" />

          {experienceTimeline.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: idx * 0.1 }}
              className={`relative flex items-start gap-6 mb-12 ${
                idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full bg-gradient-to-tr from-accent-primary to-accent-secondary border-4 border-dark-bg md:-translate-x-1/2 z-10 glow-blue" />

              {/* Content card */}
              <div className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${idx % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8 md:ml-auto'}`}>
                <motion.div
                  whileHover={{ scale: 1.02, y: -4 }}
                  className="p-6 rounded-2xl glassmorphism border border-light-border dark:border-dark-border hover:border-accent-primary/30 transition-all"
                >
                  <div className={`flex items-center gap-2 mb-2 ${idx % 2 === 0 ? 'md:justify-end' : ''}`}>
                    <span className="text-2xl">{item.icon}</span>
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-accent-primary bg-accent-primary/10 px-2 py-0.5 rounded-full">
                      {item.type}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-light-text dark:text-dark-text">{item.title}</h3>
                  <p className="text-sm font-semibold text-accent-secondary mt-1">{item.organization}</p>
                  <p className="text-xs font-mono text-light-muted dark:text-dark-muted mt-1">{item.duration}</p>
                  
                  {Array.isArray(item.description) ? (
                    <ul className={`text-sm text-light-muted dark:text-dark-muted mt-3 leading-relaxed list-none flex flex-col gap-1.5 ${
                      idx % 2 === 0 ? 'md:items-end' : 'md:items-start'
                    }`}>
                      {item.description.map((bullet, bIdx) => (
                        <li key={bIdx} className={`flex gap-2 items-start ${
                          idx % 2 === 0 ? 'md:flex-row-reverse text-right' : 'text-left'
                        }`}>
                          <span className="text-accent-primary flex-shrink-0 mt-1.5">•</span>
                          <span>{renderFormattedText(bullet)}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-light-muted dark:text-dark-muted mt-3 leading-relaxed">
                      {renderFormattedText(item.description)}
                    </p>
                  )}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
