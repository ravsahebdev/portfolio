import { useEffect, useRef, useState } from 'react';

/**
 * Animates a number counting up from 0 to `value` whenever it scrolls into
 * view, and resets back to 0 when scrolled back up out of view — so it
 * replays every time, matching the rest of the site's scroll behaviour.
 *
 * `value` should be numeric-ish; `prefix`/`suffix` wrap the display string
 * (e.g. prefix="" suffix="+" for "150+", suffix="%" for "99%", suffix="K+").
 */
export default function Counter({ value, prefix = '', suffix = '', duration = 1.2 }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    const target = parseFloat(value);
    if (Number.isNaN(target)) {
      setDisplay(value);
      return undefined;
    }

    const el = ref.current;
    if (!el) return undefined;

    const animateTo = (from, to) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      const start = performance.now();
      const decimals = String(value).includes('.') ? 1 : 0;

      const tick = (now) => {
        const elapsed = (now - start) / 1000;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        const current = from + (to - from) * eased;
        setDisplay(Number(current.toFixed(decimals)));
        if (progress < 1) {
          rafRef.current = requestAnimationFrame(tick);
        }
      };
      rafRef.current = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animateTo(0, target);
        } else {
          if (rafRef.current) cancelAnimationFrame(rafRef.current);
          setDisplay(0);
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [value, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
