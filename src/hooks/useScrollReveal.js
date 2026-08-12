import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Reveal every element matching `selector` (scoped inside the gsap context
 * root) with a scroll-triggered fade/slide.
 *
 * Behaviour:
 *   - scroll DOWN past the element  -> animates IN
 *   - scroll back UP past that point -> animates back OUT (reverse)
 *   - scroll down through it again  -> plays the same IN animation again
 *   - does NOT hide again just because you scroll further down past it,
 *     and does NOT re-show just because you scroll up into it from below.
 *
 * toggleActions "play none none reverse":
 *   onEnter (scrolling down into it)              -> play
 *   onLeave (scrolling down past it)               -> none   (stays visible)
 *   onEnterBack (scrolling up into it from below)  -> none   (stays as-is)
 *   onLeaveBack (scrolling up past it, exits above) -> reverse (hides again)
 */
export function reveal(selector, vars = {}, opts = {}) {
  const els = gsap.utils.toArray(selector);
  els.forEach((el, i) => {
    gsap.fromTo(
      el,
      { opacity: 0, ...vars.from },
      {
        opacity: 1,
        ...vars.to,
        duration: opts.duration || 0.7,
        delay: opts.stagger ? i * opts.stagger : 0,
        ease: opts.ease || 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: opts.start || 'top 90%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });
}

/**
 * Runs `setup(context)` inside a gsap.context() scoped to `rootRef`, and
 * cleans everything up (killing that page's ScrollTriggers) when the
 * component unmounts or the route changes. This keeps pages independent so
 * navigating between routes never leaves stale/orphaned triggers behind.
 */
export function useScrollReveal(rootRef, setup, deps = []) {
  useEffect(() => {
    if (!rootRef.current) return undefined;

    let cleanupExtras = () => {};

    const ctx = gsap.context(() => {
      setup();

      const refresh = () => ScrollTrigger.refresh();
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(refresh);
      }
      window.addEventListener('load', refresh);

      // Layout can still be settling right after route change / images
      // loading — a couple of delayed refreshes catch that safely.
      const t1 = setTimeout(refresh, 200);
      const t2 = setTimeout(refresh, 800);

      cleanupExtras = () => {
        window.removeEventListener('load', refresh);
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }, rootRef.current);

    return () => {
      cleanupExtras();
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
