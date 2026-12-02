/**
 * Smoothly scrolls to a DOM section by ID while accounting for the sticky header height.
 */
export function scrollToSection(sectionId, offset = 84) {
  if (!sectionId || sectionId === 'home') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const target = document.getElementById(sectionId);
  if (!target) return;

  const elementTop = target.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({
    top: Math.max(0, elementTop - offset),
    behavior: 'smooth',
  });
}
