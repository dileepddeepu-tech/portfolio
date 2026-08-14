import { motion } from 'framer-motion';
import { FaExternalLinkAlt } from 'react-icons/fa';
import SectionTitle from './ui/SectionTitle';
import { codingProfiles } from '../data/portfolioData';
import { staggerContainer, scaleIn } from '../animations/variants';

export default function CodingProfiles() {
  return (
    <section id="profiles" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle
          title="My"
          highlight="Profiles"
          subtitle="Connect with me on competitive programming and developer platforms."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
        >
          {codingProfiles.map((profile, idx) => {
            const Icon = profile.icon;
            return (
              <motion.a
                key={profile.name}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                variants={scaleIn}
                whileHover={{ y: -8, scale: 1.03 }}
                className="group flex flex-col items-center p-6 rounded-2xl glassmorphism border border-light-border dark:border-dark-border hover:border-accent-primary/40 transition-all text-center"
              >
                <div className="relative mb-4">
                  <div
                    className="w-16 h-16 rounded-full overflow-hidden border-2 border-light-border dark:border-dark-border group-hover:border-accent-primary transition-colors flex items-center justify-center bg-white dark:bg-slate-900"
                  >
                    <img
                      src={profile.avatar}
                      alt={profile.name}
                      className="w-10 h-10 object-contain"
                      loading="lazy"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div className="hidden w-full h-full items-center justify-center" style={{ color: profile.color }}>
                      <Icon className="w-8 h-8" />
                    </div>
                  </div>
                  <div
                    className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center bg-dark-bg border border-dark-border"
                    style={{ color: profile.color }}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                </div>

                <h3 className="text-base font-bold text-light-text dark:text-dark-text group-hover:text-accent-primary transition-colors">
                  {profile.name}
                </h3>
                <p className="text-sm font-mono text-accent-secondary mt-1">{profile.username}</p>
                <p className="text-xs text-light-muted dark:text-dark-muted mt-2">{profile.stats}</p>

                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-accent-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  Visit Profile <FaExternalLinkAlt className="w-3 h-3" />
                </span>
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
