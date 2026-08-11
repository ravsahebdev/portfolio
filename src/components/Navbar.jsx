import { Moon, ArrowRight } from 'lucide-react';

const links = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Blog', 'Testimonials', 'Contact'];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-[#0a0a12]/90 backdrop-blur border-b border-white/5">
      <div className="max-w-[1200px] mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center font-bold text-lg">
            RV
          </div>
          <div>
            <p className="font-semibold leading-tight text-[15px]">Ravsaheb Vagre</p>
            <p className="text-xs text-gray-400 leading-tight">Full Stack Developer &amp; Tech Consultant</p>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-7 text-sm text-gray-300">
          {links.map((l, i) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className={`relative pb-1 hover:text-white transition-colors ${
                i === 0 ? 'text-white' : ''
              }`}
            >
              {l}
              {i === 0 && (
                <span className="absolute left-0 -bottom-[2px] w-full h-[2px] gradient-bg rounded-full" />
              )}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button className="hidden sm:flex items-center gap-2 gradient-bg text-white text-sm font-medium px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity">
            Let's Connect <ArrowRight size={15} />
          </button>
          <button className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-gray-300 hover:text-white">
            <Moon size={16} />
          </button>
        </div>
      </div>
    </header>
  );
}
