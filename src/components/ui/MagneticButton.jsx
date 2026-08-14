import { motion } from 'framer-motion';
import useMagnetic from '../../hooks/useMagnetic';

/** Button with magnetic hover + ripple effect */
export default function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  download,
  type = 'button',
  disabled = false,
  ...props
}) {
  const { ref, position, handleMouseMove, handleMouseLeave } = useMagnetic(0.25);

  const baseStyles =
    'relative inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold font-sans text-sm transition-all duration-300 neon-btn focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary';

  const variants = {
    primary:
      'bg-gradient-to-r from-accent-primary to-accent-secondary hover:from-accent-secondary hover:to-accent-primary text-white shadow-lg shadow-accent-primary/25 hover:shadow-accent-secondary/30',
    secondary:
      'glassmorphism text-light-text dark:text-dark-text border border-light-border dark:border-dark-border hover:border-accent-primary/50 hover:text-accent-primary',
    outline:
      'border-2 border-accent-cyan/40 text-accent-cyan hover:bg-accent-cyan/10 font-mono',
  };

  const style = { transform: `translate(${position.x}px, ${position.y}px)` };

  const handleRipple = (e) => {
    const btn = ref.current;
    if (!btn) return;
    const circle = document.createElement('span');
    const diameter = Math.max(btn.clientWidth, btn.clientHeight);
    const radius = diameter / 2;
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - btn.getBoundingClientRect().left - radius}px`;
    circle.style.top = `${e.clientY - btn.getBoundingClientRect().top - radius}px`;
    circle.classList.add('ripple-effect');
    btn.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
  };

  const combinedClass = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <motion.a
        ref={ref}
        href={href}
        download={download}
        style={style}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleRipple}
        whileTap={{ scale: 0.97 }}
        className={combinedClass}
        {...props}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      onClick={(e) => {
        handleRipple(e);
        onClick?.(e);
      }}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: disabled ? 1 : 0.97 }}
      className={`${combinedClass} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
