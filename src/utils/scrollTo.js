/** Smooth scroll utility for anchor navigation */
export const scrollToSection = (href) => {
  const id = href.replace('#', '');
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};
