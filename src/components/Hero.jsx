import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import CanvasParticles from './CanvasParticles';
import TypedText from './TypedText';
import MagneticButton from './ui/MagneticButton';
import GradientBlobs from './ui/GradientBlobs';
import { personalInfo, floatingTechIcons } from '../data/portfolioData';
import useParallax from '../hooks/useParallax';
import { staggerContainer, slideUp } from '../animations/variants';

export default function Hero() {
  const parallax = useParallax(15);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-gradient-premium bg-grid-pattern"
    >
      <CanvasParticles />
      <GradientBlobs />

      {/* Floating tech icons */}
      {floatingTechIcons.map(({ icon: Icon, color, position, delay }, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.6, scale: 1 }}
          transition={{ delay: delay + 0.5, duration: 0.5 }}
          className={`absolute ${position} hidden lg:flex p-3 rounded-xl glassmorphism border border-dark-border z-[1]`}
          style={{ transform: `translate(${parallax.x * (idx % 2 ? 1 : -1)}px, ${parallax.y}px)` }}
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3 + idx * 0.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Icon className="w-6 h-6" style={{ color }} />
          </motion.div>
        </motion.div>
      ))}

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, type: 'spring' }}
            className="lg:col-span-5 flex justify-center order-1 lg:order-none"
            style={{ transform: `translate(${parallax.x * -0.5}px, ${parallax.y * -0.5}px)` }}
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-accent-primary via-accent-secondary to-accent-cyan animate-pulse-slow blur-xl opacity-40 scale-110" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-1 rounded-full bg-gradient-to-tr from-accent-primary via-accent-secondary to-accent-cyan opacity-60"
              />
              <img
                src={personalInfo.profileImage}
                alt={personalInfo.name}
                className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full object-cover profile-glow border-4 border-dark-bg"
                loading="eager"
              />
            </div>
          </motion.div>

          {/* Bio Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col text-center lg:text-left order-2"
          >
            <motion.div variants={slideUp} className="inline-flex items-center gap-2 self-center lg:self-start mb-5">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-cyan" />
              </span>
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-accent-cyan bg-accent-cyan/10 border border-accent-cyan/20 px-3 py-1 rounded-full">
                {personalInfo.availability}
              </span>
            </motion.div>

            <motion.p variants={slideUp} className="text-accent-primary font-mono text-sm mb-2">
              Hello, World! 👋
            </motion.p>

            <motion.h1
              variants={slideUp}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold font-sans tracking-tight mb-3 text-white"
            >
              I'm{' '}
              <span className="text-gradient">{personalInfo.name}</span>
            </motion.h1>

            <motion.p variants={slideUp} className="text-lg md:text-xl text-dark-muted font-medium mb-4">
              {personalInfo.title}
            </motion.p>

            <motion.div variants={slideUp} className="text-base sm:text-lg md:text-xl font-bold h-8 mb-6">
              <span className="text-white mr-2">Aspiring</span>
              <TypedText strings={personalInfo.typingRoles} speed={80} backSpeed={40} delay={2500} />
            </motion.div>

            <motion.p variants={slideUp} className="text-base text-dark-muted leading-relaxed max-w-xl mb-8 mx-auto lg:mx-0">
              {personalInfo.intro}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={slideUp} className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
              <MagneticButton href="#projects" variant="primary">
                View Projects <FaArrowRight className="w-3.5 h-3.5" />
              </MagneticButton>
            </motion.div>

            {/* Social Icons */}
            <motion.div variants={slideUp} className="flex gap-3 justify-center lg:justify-start">
              {personalInfo.socialLinks.map(({ name, url, icon: Icon }) => (
                <motion.a
                  key={name}
                  href={url}
                  target={url.startsWith('mailto:') ? '_self' : '_blank'}
                  rel={url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  aria-label={name}
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-3 rounded-xl glassmorphism border border-dark-border text-dark-muted hover:text-accent-primary hover:border-accent-primary/40 hover:glow-blue transition-all"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
