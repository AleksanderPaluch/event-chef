import { langFromPath, pathFor } from "../data/pages";

export const smoothScrollTo = (id: string, duration = 1200) => {
  const element = document.getElementById(id);
  if (!element) return;

  const start = window.scrollY;
  const target = element.getBoundingClientRect().top + window.scrollY;
  const distance = target - start;
  let startTime: number | null = null;

  const easeInOutCubic = (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = (timestamp: number) => {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    window.scrollTo(0, start + distance * easeInOutCubic(progress));
    if (progress < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
};

/** Przewija do sekcji na bieżącej podstronie, a gdy jej tu nie ma — otwiera ją na stronie głównej. */
export const goToSection = (id: string, pathname: string, navigate: (to: string) => void) => {
  if (document.getElementById(id)) smoothScrollTo(id);
  else navigate(`${pathFor("home", langFromPath(pathname))}#${id}`);
};
