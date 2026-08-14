import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaCheckCircle } from 'react-icons/fa';
import SectionTitle from './ui/SectionTitle';
import { projectsData } from '../data/portfolioData';

function ProjectCard({ project }) {
  const { title, description, features, tech, category, image, github, demo, duration } = project;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="glassmorphism rounded-2xl overflow-hidden flex flex-col h-full group border border-light-border dark:border-dark-border hover:border-accent-primary/30 hover:glow-blue transition-all"
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent opacity-60" />
        <span className="absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full bg-accent-primary/90 text-white backdrop-blur-sm">
          {category}
        </span>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-light-text dark:text-dark-text mb-1 group-hover:text-accent-primary transition-colors">
          {title}
        </h3>
        {duration && (
          <p className="text-xs font-mono text-accent-secondary mb-2">{duration}</p>
        )}
        <p className="text-sm text-light-muted dark:text-dark-muted leading-relaxed mb-4 flex-grow">
          {description}
        </p>

        {/* Features */}
        <ul className="flex flex-col gap-1.5 mb-4">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-center gap-2 text-xs text-light-muted dark:text-dark-muted">
              <FaCheckCircle className="w-3 h-3 text-accent-cyan flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {tech.map((t, idx) => (
            <span
              key={idx}
              className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-light-muted dark:text-dark-muted border border-light-border dark:border-dark-border"
            >
              {t}
            </span>
          ))}
        </div>

        <div className={`${demo && demo !== '#' ? 'grid grid-cols-2' : 'flex'} gap-3 mt-auto`}>
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center justify-center gap-2 py-2.5 px-3 text-sm font-medium rounded-xl border border-light-border dark:border-dark-border hover:bg-accent-primary/10 hover:border-accent-primary/40 hover:text-accent-primary transition-all ${demo && demo !== '#' ? '' : 'w-full'}`}
          >
            <FaGithub className="w-4 h-4" /> GitHub
          </a>
          {demo && demo !== '#' && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 px-3 text-sm font-medium rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary text-white hover:from-accent-secondary hover:to-accent-primary transition-all shadow-md shadow-accent-primary/20"
            >
              <FaExternalLinkAlt className="w-3.5 h-3.5" /> Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...new Set(projectsData.map((p) => p.category))];
  const filtered = filter === 'All' ? projectsData : projectsData.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle
          title="Featured"
          highlight="Projects"
          subtitle="A showcase of my full-stack, AI/ML, and web development projects built with modern technologies."
        />

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 text-sm font-semibold rounded-xl border transition-all duration-300 ${
                filter === cat
                  ? 'bg-gradient-to-r from-accent-primary to-accent-secondary text-white border-transparent shadow-lg shadow-accent-primary/20'
                  : 'glassmorphism border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted hover:text-accent-primary hover:border-accent-primary/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
