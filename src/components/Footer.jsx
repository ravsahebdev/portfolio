import { Mail, Phone, MapPin, Heart } from 'lucide-react';

const quickLinks = ['About Me', 'Skills', 'Projects', 'Experience', 'Blog', 'Contact'];
const services = ['Web Development', 'Mobile Development', 'UI/UX Design', 'Consulting', 'Code Review', 'Technical Writing'];

// Simple inline brand glyphs (lucide-react no longer ships brand icons)
const socialIcons = [
  {
    name: 'LinkedIn',
    path: 'M4.98 3.5a2.5 2.5 0 11-.02 5.001A2.5 2.5 0 014.98 3.5zM3 9h4v12H3zM9 9h3.8v1.64h.05c.53-.98 1.83-2.02 3.77-2.02 4.03 0 4.78 2.5 4.78 5.76V21h-4v-5.6c0-1.34-.02-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.97V21H9z',
  },
  {
    name: 'GitHub',
    path: 'M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.22-3.37-1.22-.46-1.2-1.11-1.52-1.11-1.52-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.57 2.34 1.12 2.91.86.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.05 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05a9.3 9.3 0 015 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.63 1.03 2.75 0 3.92-2.35 4.79-4.58 5.04.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.26 10.26 0 0022 12.25C22 6.58 17.52 2 12 2z',
  },
  {
    name: 'Twitter',
    path: 'M22 5.9c-.74.33-1.53.55-2.36.65a4.1 4.1 0 001.8-2.27 8.2 8.2 0 01-2.6 1a4.09 4.09 0 00-6.97 3.73A11.6 11.6 0 013 4.9a4.08 4.08 0 001.27 5.46 4.05 4.05 0 01-1.86-.51v.05a4.09 4.09 0 003.28 4.01c-.6.16-1.23.19-1.85.07a4.1 4.1 0 003.82 2.84A8.2 8.2 0 012 18.57a11.57 11.57 0 006.29 1.84c7.55 0 11.68-6.26 11.68-11.68l-.01-.53A8.3 8.3 0 0022 5.9z',
  },
  {
    name: 'Instagram',
    path: 'M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.97.24 2.43.4a4.9 4.9 0 011.77 1.15 4.9 4.9 0 011.15 1.77c.16.46.35 1.26.4 2.43.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.24 1.97-.4 2.43a4.9 4.9 0 01-1.15 1.77 4.9 4.9 0 01-1.77 1.15c-.46.16-1.26.35-2.43.4-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.97-.24-2.43-.4a4.9 4.9 0 01-1.77-1.15 4.9 4.9 0 01-1.15-1.77c-.16-.46-.35-1.26-.4-2.43C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.24-1.97.4-2.43a4.9 4.9 0 011.15-1.77A4.9 4.9 0 015.55 1.8c.46-.16 1.26-.35 2.43-.4C9.25 2.17 9.63 2.16 12 2.16zm0 1.8c-3.15 0-3.5.01-4.74.07-.96.04-1.48.2-1.82.34-.46.18-.78.39-1.13.74-.35.35-.56.67-.74 1.13-.14.34-.3.86-.34 1.82-.06 1.24-.07 1.59-.07 4.74s.01 3.5.07 4.74c.04.96.2 1.48.34 1.82.18.46.39.78.74 1.13.35.35.67.56 1.13.74.34.14.86.3 1.82.34 1.24.06 1.59.07 4.74.07s3.5-.01 4.74-.07c.96-.04 1.48-.2 1.82-.34.46-.18.78-.39 1.13-.74.35-.35.56-.67.74-1.13.14-.34.3-.86.34-1.82.06-1.24.07-1.59.07-4.74s-.01-3.5-.07-4.74c-.04-.96-.2-1.48-.34-1.82a3.1 3.1 0 00-.74-1.13 3.1 3.1 0 00-1.13-.74c-.34-.14-.86-.3-1.82-.34-1.24-.06-1.59-.07-4.74-.07zm0 4.59a5.45 5.45 0 110 10.9 5.45 5.45 0 010-10.9zm0 1.8a3.65 3.65 0 100 7.3 3.65 3.65 0 000-7.3zm5.66-1.99a1.27 1.27 0 11-2.55 0 1.27 1.27 0 012.55 0z',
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
    <footer className="border-t border-white/5">
      <div className="max-w-[1200px] mx-auto px-6 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl gradient-bg flex items-center justify-center font-bold text-sm">
              RV
            </div>
            <span className="font-semibold">Ravsaheb Vagre</span>
          </div>
          <p className="text-sm text-gray-500 leading-relaxed mb-4">
            Building digital solutions with passion and precision for over 30 years.
          </p>
          <div className="flex gap-3">
            {socialIcons.map((s) => (
              <a
                key={s.name}
                href="#"
                aria-label={s.name}
                className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/30 transition"
              >
                <SocialIcon path={s.path} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-medium mb-4 text-sm">Quick Links</h4>
          <ul className="space-y-2.5 text-sm text-gray-500">
            {quickLinks.map((l) => (
              <li key={l}>
                <a href="#" className="hover:text-gray-300 transition">{l}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-medium mb-4 text-sm">Services</h4>
          <ul className="space-y-2.5 text-sm text-gray-500">
            {services.map((l) => (
              <li key={l}>
                <a href="#" className="hover:text-gray-300 transition">{l}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-medium mb-4 text-sm">Contact Info</h4>
          <ul className="space-y-3 text-sm text-gray-500">
            <li className="flex items-center gap-2">
              <Mail size={14} /> ravsaheb.vagre@example.com
            </li>
            <li className="flex items-center gap-2">
              <Phone size={14} /> +91 1234567890
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={14} /> Pune, Maharashtra, India
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="max-w-[1200px] mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <p>© 2024 Ravsaheb Vagre. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Designed &amp; Built with <Heart size={12} className="text-red-500 fill-red-500" />
          </p>
        </div>
      </div>
    </footer>
  );
}
