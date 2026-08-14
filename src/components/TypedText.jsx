import { useState, useEffect } from 'react';

export default function TypedText({ strings, speed = 80, backSpeed = 50, delay = 2000 }) {
  const [currentText, setCurrentText] = useState('');
  const [arrayIndex, setArrayIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const fullText = strings[arrayIndex];

    if (isDeleting) {
      // Deleting text
      timer = setTimeout(() => {
        setCurrentText((prev) => prev.slice(0, -1));
      }, backSpeed);
    } else {
      // Typing text
      timer = setTimeout(() => {
        setCurrentText((prev) => fullText.slice(0, prev.length + 1));
      }, speed);
    }

    // Word completed, pause before deleting
    if (!isDeleting && currentText === fullText) {
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, delay);
    }

    // Deletion completed, switch to next word
    if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setArrayIndex((prev) => (prev + 1) % strings.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, arrayIndex, strings, speed, backSpeed, delay]);

  return (
    <span className="inline-block">
      <span className="text-gradient">{currentText}</span>
      <span className="animate-[pulse_1s_infinite] font-semibold text-accent-cyan ml-0.5">|</span>
    </span>
  );
}
