import { useState, useEffect, useRef } from 'react';

export function useCountUp(target: number, duration = 1200, startOnMount = true) {
  const [count, setCount] = useState(0);
  const startTime = useRef<number>(0);
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    if (!startOnMount) return;
    startTime.current = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress < 1) rafId.current = requestAnimationFrame(animate);
    };
    rafId.current = requestAnimationFrame(animate);
    return () => {
      if (rafId.current !== null) cancelAnimationFrame(rafId.current);
    };
  }, [target, duration, startOnMount]);

  return count;
}
