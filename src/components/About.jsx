import { motion } from 'framer-motion';
import { FaJava, FaReact, FaUsers, FaRocket } from 'react-icons/fa';
import SectionTitle from './ui/SectionTitle';
import AnimatedCounter from './ui/AnimatedCounter';
import GradientBlobs from './ui/GradientBlobs';
import { aboutInfo, personalInfo } from '../data/portfolioData';
import { slideLeft, slideRight } from '../animations/variants';

const highlightIcons = [FaJava, FaReact, FaUsers, FaRocket];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <GradientBlobs />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionTitle
          title="About"
          highlight="Me"
          subtitle="Get to know the person behind the code — my journey, passion, and what drives me as a developer."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Introduction */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-6 flex flex-col gap-5"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-light-text dark:text-dark-text">
              Passionate about building{' '}
              <span className="text-gradient">impactful software</span>
            </h3>

            {aboutInfo.paragraphs.map((para, idx) => {
              const parts = para.split(/(\*\*.*?\*\*)/g);
              return (
                <p key={idx} className="text-base text-light-muted dark:text-dark-muted leading-relaxed">
                  {parts.map((part, i) => {
                    if (part.startsWith('**') && part.endsWith('**')) {
                      return (
                        <strong key={i} className="font-semibold text-light-text dark:text-dark-text">
                          {part.slice(2, -2)}
                        </strong>
                      );
                    }
                    return part;
                  })}
                </p>
              );
            })}

            {/* Highlight pills */}
            <div className="flex flex-wrap gap-3 mt-4">
              {aboutInfo.highlights.map((item, idx) => {
                const Icon = highlightIcons[idx] || FaRocket;
                return (
                  <motion.span
                    key={idx}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full glassmorphism border border-light-border dark:border-dark-border text-sm font-medium text-light-text dark:text-dark-text"
                  >
                    <Icon className="w-3.5 h-3.5 text-accent-primary" />
                    {item}
                  </motion.span>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Stats */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-6"
          >
            <div className="p-8 rounded-2xl glassmorphism border border-light-border dark:border-dark-border glow-purple">
              <h4 className="text-xl font-bold text-light-text dark:text-dark-text mb-6">
                By the Numbers
              </h4>
              <div className="grid grid-cols-2 gap-4">
                {personalInfo.stats.map((stat, idx) => (
                  <AnimatedCounter key={idx} value={stat.value} label={stat.label} />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
