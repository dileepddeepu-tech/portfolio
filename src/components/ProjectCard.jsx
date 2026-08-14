import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

export default function ProjectCard({ project }) {
  const { title, description, tech, category, image, github, demo } = project;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -6 }}
      className="glassmorphism rounded-2xl overflow-hidden flex flex-col h-full group"
    >
      {/* Project Image Container */}
      <div className="relative aspect-video overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-accent-primary text-white backdrop-blur-md">
            {category}
          </span>
        </div>
        <span className="absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full bg-light-bg/85 dark:bg-dark-bg/85 text-accent-primary border border-light-border dark:border-dark-border shadow-sm">
          {category}
        </span>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold font-sans text-light-text dark:text-dark-text mb-2.5 group-hover:text-accent-primary transition-colors">
          {title}
        </h3>
        <p className="text-sm text-light-muted dark:text-dark-muted font-sans leading-relaxed mb-5 flex-grow">
          {description}
        </p>

        {/* Tech Badges */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {tech.map((t, idx) => (
            <span
              key={idx}
              className="text-xs font-mono px-2 py-0.5 rounded-md bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-slate-300 border border-gray-200/50 dark:border-slate-700/50"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className={`${demo && demo !== '#' ? 'grid grid-cols-2' : 'flex'} gap-3 mt-auto`}>
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center justify-center gap-2 py-2 px-3 text-sm font-medium rounded-xl border border-light-border dark:border-dark-border hover:bg-gray-50 dark:hover:bg-slate-800 transition-all font-sans text-light-text dark:text-dark-text ${demo && demo !== '#' ? '' : 'w-full'}`}
          >
            <FaGithub className="w-4 h-4" /> Code
          </a>
          {demo && demo !== '#' && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2 px-3 text-sm font-medium rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary hover:from-accent-secondary hover:to-accent-primary text-white transition-all font-sans shadow-md shadow-accent-primary/10"
            >
              <FaExternalLinkAlt className="w-3.5 h-3.5" /> Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
