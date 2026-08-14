import { motion } from 'framer-motion';
import { FaCertificate, FaExternalLinkAlt, FaAward } from 'react-icons/fa';
import { certificationsData } from '../data/portfolioData';

export default function Certifications() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 90, damping: 14 },
    },
  };

  return (
    <section id="certifications" className="py-20 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold font-sans text-light-text dark:text-dark-text"
          >
            Licences & <span className="text-gradient">Certifications</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '60px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-accent-primary to-accent-secondary mx-auto mt-3 rounded-full"
          />
          <p className="text-sm text-light-muted dark:text-dark-muted font-sans mt-4 max-w-lg mx-auto">
            Professional development courses and vendor-certified milestones I have achieved.
          </p>
        </div>

        {/* Certifications Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {certificationsData.map((cert, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -5 }}
              className="glassmorphism rounded-2xl p-6 flex flex-col justify-between border border-light-border dark:border-dark-border group relative overflow-hidden transition-all duration-300"
            >
              {/* Badge Overlay */}
              <div className="absolute -right-6 -bottom-6 text-gray-100 dark:text-slate-800/20 text-8xl pointer-events-none transition-transform duration-500 group-hover:scale-110 group-hover:text-accent-primary/10">
                <FaAward />
              </div>

              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-violet-50 dark:bg-violet-950/20 text-accent-secondary border border-violet-100/50 dark:border-violet-900/30">
                    <FaCertificate className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono font-bold tracking-wider text-light-muted dark:text-dark-muted bg-gray-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                    {cert.date}
                  </span>
                </div>

                {/* Title & Issuer */}
                <h3 className="text-lg font-bold font-sans text-light-text dark:text-dark-text mb-1 group-hover:text-accent-primary transition-colors">
                  {cert.title}
                </h3>
                <p className="text-sm font-semibold font-sans text-accent-primary mb-3">
                  {cert.issuer}
                </p>

                {/* Credential ID */}
                {cert.credentialId && (
                  <p className="text-[11px] font-mono text-light-muted dark:text-dark-muted mb-4">
                    ID: <span className="font-semibold">{cert.credentialId}</span>
                  </p>
                )}

                {/* Skills tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {cert.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-gray-50 dark:bg-slate-900 text-gray-500 dark:text-slate-400 border border-gray-100 dark:border-slate-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Verify Link */}
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 self-start text-xs font-bold font-sans text-accent-primary hover:text-accent-secondary transition-colors"
              >
                Verify Credential <FaExternalLinkAlt className="w-2.5 h-2.5" />
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
