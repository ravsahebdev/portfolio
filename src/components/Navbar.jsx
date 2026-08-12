import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Moon, ArrowRight, Menu, X } from 'lucide-react';
import { useState } from 'react';

// In-page sections that only exist on the Home page.
const homeSections = [
  { label: 'About', hash: '#about' },
  { label: 'Skills', hash: '#skills' },
  { label: 'Projects', hash: '#projects' },
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const goToSection = (hash) => {
    setOpen(false);

    if (location.pathname === '/') {
      const el = document.querySelector(hash);

      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(`/${hash}`);
    }
  };

  const goToContact = () => {
    setOpen(false);

    if (location.pathname === '/') {
      document.querySelector('#contact')?.scrollIntoView({
        behavior: 'smooth',
      });
    } else {
      navigate('/#contact');
    }
  };

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link
          to="/"
          className="brand"
          onClick={() => setOpen(false)}
        >
          <div className="brand__logo">RV</div>

          <div>
            <p className="brand__name">
              Ravsaheb Ashok Vagre
            </p>

            <p className="brand__role">
              Frontend Developer
            </p>
          </div>
        </Link>

        <nav className={`nav ${open ? 'nav--open' : ''}`}>
          <Link
            to="/"
            className={`nav__link ${
              location.pathname === '/' ? 'is-active' : ''
            }`}
            onClick={() => setOpen(false)}
          >
            Home

            {location.pathname === '/' && (
              <span className="nav__underline" />
            )}
          </Link>

          {homeSections.map((section) => (
            <button
              key={section.hash}
              className="nav__link nav__link--btn"
              onClick={() => goToSection(section.hash)}
            >
              {section.label}
            </button>
          ))}

          <button
            className="nav__link nav__link--btn"
            onClick={goToContact}
          >
            Contact
          </button>
        </nav>

        <div className="navbar__actions">
          <button
            className="btn btn--gradient btn--sm hide-mobile"
            onClick={goToContact}
          >
            Let's Connect <ArrowRight size={15} />
          </button>

          <button
            className="icon-btn"
            aria-label="Toggle theme"
          >
            <Moon size={16} />
          </button>

          <button
            className="menu-btn"
            aria-label="Open menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}