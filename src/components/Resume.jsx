import { motion } from 'framer-motion';
import { FaFileAlt, FaFileCode, FaAward } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';

export default function Resume() {
  return (
    <section id="resume" className="py-20 bg-transparent relative">
      <div className="max-w-4xl mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold font-sans text-light-text dark:text-dark-text"
          >
            My <span className="text-gradient">Resume</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '60px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-accent-primary to-accent-secondary mx-auto mt-3 rounded-full"
          />
          <p className="text-sm text-light-muted dark:text-dark-muted font-sans mt-4 max-w-lg mx-auto">
            Review my professional background and academic credentials.
          </p>
        </div>

        {/* Resume Preview Sheet */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glassmorphism rounded-3xl border border-light-border dark:border-dark-border p-8 md:p-10 shadow-2xl relative overflow-hidden"
        >
          {/* Top Decorative Header */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-pink" />

          {/* Sheet Body */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Column 1: Header / Contact Info */}
            <div className="md:col-span-1 border-b md:border-b-0 md:border-r border-light-border dark:border-dark-border pb-6 md:pb-0 md:pr-8 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-black font-sans text-light-text dark:text-dark-text">
                  {personalInfo.name}
                </h3>
                <p className="text-xs font-semibold font-mono text-accent-primary mt-1">
                  Computer Science Student
                </p>
                <div className="mt-6 flex flex-col gap-3 text-xs font-medium font-sans text-light-muted dark:text-dark-muted">
                  <p>Tumkur, Karnataka</p>
                  <p>dileepddeepu@gmail.com</p>
                  <p>github.com/dileepddeepu-tech</p>
                </div>
              </div>

              <div className="hidden md:block mt-12">
                <FaFileAlt className="w-16 h-16 text-gray-200 dark:text-slate-800" />
              </div>
            </div>

            {/* Column 2: Resume Highlights */}
            <div className="md:col-span-2 flex flex-col gap-6">
              {/* Education section */}
              <div>
                <h4 className="flex items-center gap-2 text-sm font-bold font-sans text-light-text dark:text-dark-text uppercase tracking-wider mb-2.5">
                  <FaFileCode className="text-accent-primary" /> Education
                </h4>
                <div className="text-xs font-sans text-light-muted dark:text-dark-muted">
                  <p className="font-bold text-light-text dark:text-dark-text text-sm">Bachelor of Engineering (B.E.) in CSE</p>
                  <p className="text-accent-secondary font-medium">Visvesvaraya Technological University (2023 - Present)</p>
                  <p className="mt-1">Current 3rd Year. Academic focus in algorithms, backend architectures, databases. CGPA: 8.9/10</p>
                </div>
              </div>

              {/* Core Skill summary */}
              <div>
                <h4 className="flex items-center gap-2 text-sm font-bold font-sans text-light-text dark:text-dark-text uppercase tracking-wider mb-2.5">
                  <FaAward className="text-accent-pink" /> Core Skills
                </h4>
                <div className="flex flex-wrap gap-2">
                  {['Java', 'Python', 'C', 'Data Structures & Algorithms', 'MySQL', 'React.js', 'Git'].map((s, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-slate-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
