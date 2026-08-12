import { useRef } from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import CTA from '../components/CTA';
import gsap from 'gsap';
import { useScrollReveal, reveal } from '../hooks/useScrollReveal';

export default function Home() {
  const root = useRef(null);

  useScrollReveal(
    root,
    () => {
      // Hero load-in sequence
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .from('.hero-left > *', {
          y: 24,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
        })
        .from(
          '.hero-right',
          {
            scale: 0.9,
            opacity: 0,
            duration: 0.8,
          },
          '-=0.5'
        )
        .from(
          '.stat-float',
          {
            x: 30,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
          },
          '-=0.4'
        );

      reveal(
        '.about-left > *',
        { from: { x: -30 }, to: { x: 0 } },
        { stagger: 0.08 }
      );

      reveal(
        '.about-right > div',
        { from: { x: 30 }, to: { x: 0 } },
        { stagger: 0.08 }
      );

      reveal(
        '.skill-card',
        {
          from: { y: 24, scale: 0.94 },
          to: { y: 0, scale: 1 },
        },
        { stagger: 0.05 }
      );

      reveal(
        '.project-card',
        { from: { y: 30 }, to: { y: 0 } },
        { stagger: 0.08 }
      );

      reveal(
        '.cta-banner',
        { from: { scale: 0.96 }, to: { scale: 1 } }
      );

      reveal(
        '.section__title, .eyebrow--accent',
        { from: { y: 16 }, to: { y: 0 } }
      );
    },
    []
  );

  return (
    <div ref={root}>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <CTA />
    </div>
  );
}