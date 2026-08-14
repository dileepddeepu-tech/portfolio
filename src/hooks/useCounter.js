import { useEffect, useState } from 'react';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

/** Animated counter that counts up when scrolled into view */
export default function useCounter(end, duration = 2000) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [count, setCount] = useState('0');

  useEffect(() => {
    if (!isInView) return;

    const match = String(end).match(/^(\d+)(.*)$/);
    if (!match) {
      setCount(end);
      return;
    }

    const numericEnd = parseInt(match[1], 10);
    const suffix = match[2] || '';

    let start = 0;
    const increment = numericEnd / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= numericEnd) {
        setCount(`${numericEnd}${suffix}`);
        clearInterval(timer);
      } else {
        setCount(`${Math.floor(start)}${suffix}`);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, end, duration]);

  return { ref, count: isInView ? count : '0' };
}
