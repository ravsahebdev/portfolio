import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Heart } from 'lucide-react';

const quickLinks = [
  { label: 'Home', to: '/#home' },
  { label: 'About', to: '/#about' },
  { label: 'Skills', to: '/#skills' },
  { label: 'Projects', to: '/#projects' },
  { label: 'Contact', to: '/#contact' },
];

const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/ravsahebdev',
    path: 'M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.22-3.37-1.22-.46-1.2-1.11-1.52-1.11-1.52-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.57 2.34 1.12 2.91.86.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.05 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05a9.3 9.3 0 015 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.63 1.03 2.75 0 3.92-2.35 4.79-4.58 5.04.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.26 10.26 0 0022 12.25C22 6.58 17.52 2 12 2z',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ravsaheb-vagre-47b86a35a/',
    path: 'M4.98 3.5a2.5 2.5 0 11-.02 5.001A2.5 2.5 0 014.98 3.5zM3 9h4v12H3zM9 9h3.8v1.64h.05c.53-.98 1.83-2.02 3.77-2.02 4.03 0 4.78 2.5 4.78 5.76V21h-4v-5.6c0-1.34-.02-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.97V21H9z',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/ravsaheb.dev/',
    path: 'M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.97.24 2.43.4a4.9 4.9 0 011.77 1.15 4.9 4.9 0 011.15 1.77c.16.46.35 1.26.4 2.43.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.24 1.97-.4 2.43a4.9 4.9 0 01-1.15 1.77 4.9 4.9 0 01-1.77 1.15c-.46.16-1.26.35-2.43.4-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.97-.24-2.43-.4a4.9 4.9 0 01-1.77-1.15 4.9 4.9 0 01-1.15-1.77c-.16-.46-.35-1.26-.4-2.43C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.24-1.97.4-2.43a4.9 4.9 0 011.15-1.77A4.9 4.9 0 015.55 1.8c.46-.16 1.26-.3 2.43-.4C9.25 2.17 9.63 2.16 12 2.16zm0 1.8c-3.15 0-3.5.01-4.74.07-.96.04-1.48.2-1.82.34-.46.18-.78.39-1.13.74-.35.35-.56.67-.74 1.13-.14.34-.3.86-.34 1.82-.06 1.24-.07 1.59-.07 4.74s.01 3.5.07 4.74c.04.96.2 1.48.34 1.82.18.46.39.78.74 1.13.35.35.67.56 1.13.74.34.14.86.3 1.82.34 1.24.06 1.59.07 4.74.07s3.5-.01 4.74-.07c.96-.04 1.48-.2 1.82-.34.46-.18.78-.39 1.13-.74.35-.35.56-.67.74-1.13.14-.34.3-.86.34-1.82.06-1.24-.07-1.59-.07-4.74s-.01-3.5-.07-4.74c-.04-.96-.2-1.48-.34-1.82a3.1 3.1 0 00-.74-1.13 3.1 3.1 0 00-1.13-.74c-.34-.14-.86-.3-1.82-.34-1.24-.06-1.59-.07-4.74-.07zm0 4.59a5.45 5.45 0 110 10.9 5.45 5.45 0 010-10.9zm0 1.8a3.65 3.65 0 100 7.3 3.65 3.65 0 000-7.3zm5.66-1.99a1.27 1.27 0 11-2.55 0 1.27 1.27 0 012.55 0z',
  },
  {
    name: 'Threads',
    href: 'https://www.threads.net/@ravsaheb.dev',
    path: 'M16.6 11.2c-.18-2.16-1.48-3.35-3.63-3.35-1.2 0-2.2.42-2.92 1.2-.48.52-.8 1.18-.94 1.94h1.85c.12-.39.3-.7.57-.95.35-.33.83-.5 1.44-.5 1.02 0 1.62.49 1.77 1.47-1.1-.03-2.14.05-3.02.26-1.9.44-2.86 1.4-2.86 2.88 0 1.47 1.13 2.57 2.87 2.57 1.27 0 2.28-.48 3.02-1.42.16.46.25.94.26 1.45h1.72c-.03-1.13-.28-2.12-.75-2.97.42-.39.66-.9.62-1.58zm-2.01 1.53c-.43.85-1.15 1.28-2.15 1.28-.72 0-1.1-.28-1.1-.84 0-.48.41-.84 1.22-1.04.62-.16 1.3-.22 2.03-.19v.79z',
  },
];

function SocialIcon({ path }) {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
      <path d={path} />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container footer__grid">
        <div className="footer__brand">
          <div className="brand" style={{ marginBottom: '1rem' }}>
            <div className="brand__logo brand__logo--sm">RV</div>
            <span className="footer__brand-name">
              Ravsaheb Ashok Vagre
            </span>
          </div>

          <p className="footer__tagline">
            Building modern, responsive web experiences with clean code and
            thoughtful design.
          </p>

          <div className="social-row">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="social-btn"
              >
                <SocialIcon path={social.path} />
              </a>
            ))}
          </div>
        </div>

        <div className="footer__col">
          <h4 className="footer__heading">Quick Links</h4>

          <ul className="footer__list">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__heading">Contact Info</h4>

          <ul className="footer__list footer__list--icons">
            <li>
              <Mail size={14} />
              <a href="mailto:ravsahebdeveloper@gmail.com">
                ravsahebdeveloper@gmail.com
              </a>
            </li>

            <li>
              <Phone size={14} />
              <a href="tel:+919370440280">+91 9370440280</a>
            </li>

            <li>
              <MapPin size={14} />
              Pune, Maharashtra, India
            </li>
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__heading">Let's Connect</h4>

          <p className="footer__tagline">
            Have an idea, opportunity, or project worth discussing? Let’s talk.
          </p>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© 2026 Ravsaheb Ashok Vagre. All rights reserved.</p>

          <p className="footer__made">
            Designed &amp; Built with{' '}
            <Heart
              size={12}
              className="icon--heart"
              fill="#ef4444"
              stroke="none"
            />
          </p>
        </div>
      </div>
    </footer>
  );
}