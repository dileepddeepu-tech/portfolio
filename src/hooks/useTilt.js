import { useRef, useEffect, useState } from 'react';

export default function useTilt(maxTilt = 12, perspective = 1000) {
  const elementRef = useRef(null);
  const [style, setStyle] = useState({});

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    const handleMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      
      // Calculate mouse position relative to card center (normalized between -1 and 1)
      const mouseX = e.clientX - rect.left - width / 2;
      const mouseY = e.clientY - rect.top - height / 2;
      
      const xPercent = mouseX / (width / 2);
      const yPercent = mouseY / (height / 2);
      
      // Compute tilt angles (y movement tilts along X axis, x movement tilts along Y axis)
      const tiltX = -(yPercent * maxTilt).toFixed(2);
      const tiltY = (xPercent * maxTilt).toFixed(2);
      
      setStyle({
        transform: `perspective(${perspective}px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`,
        transition: 'transform 0.1s cubic-bezier(0.25, 1, 0.5, 1)',
      });
    };

    const handleMouseLeave = () => {
      setStyle({
        transform: `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`,
        transition: 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
      });
    };

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [maxTilt, perspective]);

  return { ref: elementRef, style };
}
