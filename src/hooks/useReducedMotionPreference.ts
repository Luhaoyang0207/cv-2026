import { useEffect, useState } from 'react';

const mediaQuery = '(prefers-reduced-motion: reduce)';

function readPreference() {
  return typeof window !== 'undefined' && window.matchMedia(mediaQuery).matches;
}

export function useReducedMotionPreference() {
  const [reducedMotion, setReducedMotion] = useState(readPreference);

  useEffect(() => {
    const query = window.matchMedia(mediaQuery);
    const updatePreference = () => setReducedMotion(query.matches);

    updatePreference();
    query.addEventListener('change', updatePreference);

    return () => query.removeEventListener('change', updatePreference);
  }, []);

  return reducedMotion;
}
