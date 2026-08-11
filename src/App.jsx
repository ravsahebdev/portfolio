import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero load-in sequence (plays immediately, not scroll-based — safe as is)
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero-left > *', { y: 24, opacity: 0, duration: 0.7, stagger: 0.08 })
        .from('.hero-right', { scale: 0.9, opacity: 0, duration: 0.8 }, '-=0.5')
        .from('.stat-float', { x: 30, opacity: 0, duration: 0.6, stagger: 0.1 }, '-=0.4');

      // Helper: reveal each matched element independently instead of a single
      // ScrollTrigger anchored to the first match. This avoids the whole group
      // staying stuck at opacity:0 if one trigger's position is off.
      const reveal = (selector, vars = {}) => {
        const els = gsap.utils.toArray(selector);
        els.forEach((el, i) => {
          gsap.from(el, {
            opacity: 0,
            duration: 0.6,
            delay: i * 0.06,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              toggleActions: 'play none none none',
              once: true,
            },
            ...vars,
          });
        });
      };

      reveal('.stat-item', { y: 20 });
      reveal('.about-left > *', { x: -30 });
      reveal('.about-right > div', { x: 30 });
      reveal('.skill-card', { y: 24 });
      reveal('.project-card', { y: 30 });
      reveal('.testimonial-card, .brands-card', { y: 30 });
      reveal('.cta-banner', { scale: 0.96 });

      // Layout can shift after web fonts / images finish loading, which
      // invalidates previously-calculated trigger positions. Recalculate once
      // everything is actually settled so nothing gets stuck off-screen.
      const refresh = () => ScrollTrigger.refresh();
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(refresh);
      }
      window.addEventListener('load', refresh);

      // Failsafe: if any reveal target is still stuck below opacity 1 after a
      // few seconds (edge case: a trigger element that never intersects the
      // viewport threshold, ad blockers interfering with GSAP CDN in the HTML
      // preview, etc.), force it visible so content is never permanently blank.
      const failsafe = setTimeout(() => {
        gsap.utils.toArray(
          '.stat-item, .about-left > *, .about-right > div, .skill-card, .project-card, .testimonial-card, .brands-card, .cta-banner'
        ).forEach((el) => {
          if (parseFloat(getComputedStyle(el).opacity) < 1) {
            gsap.to(el, { opacity: 1, y: 0, x: 0, scale: 1, duration: 0.4 });
          }
        });
      }, 2500);

      return () => {
        window.removeEventListener('load', refresh);
        clearTimeout(failsafe);
      };
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="min-h-screen bg-[#0a0a12] text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <StatsBar />
      <About />
      <Skills />
      <Projects />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}
