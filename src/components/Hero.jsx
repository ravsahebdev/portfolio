import { ArrowRight, Download, Code2 } from 'lucide-react';

const sideStats = [
  { value: '30+', label: 'Years Experience' },
  { value: '150+', label: 'Projects Completed' },
  { value: '50+', label: 'Happy Clients' },
  { value: '15+', label: 'Industry Awards' },
];

const techLogos = ['React', 'Next.js', 'TS', 'JS', 'Node', 'Ionic', 'AWS', 'Docker', 'GraphQL', 'Tailwind'];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-[1200px] mx-auto px-6 pt-16 pb-10 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div className="hero-left">
            <span className="inline-block text-xs font-medium text-purple-300 border border-purple-500/40 rounded-full px-4 py-1.5 mb-6">
              30+ YEARS OF EXPERIENCE
            </span>

            <h1 className="text-4xl md:text-5xl font-bold leading-[1.15] mb-5">
              Engineering Digital
              <br />
              Excellence. Delivering
              <br />
              <span className="gradient-text">Real World Impact.</span>
              <span className="text-purple-400">_</span>
            </h1>

            <p className="text-gray-400 text-base leading-relaxed max-w-md mb-8">
              I architect and build scalable, high-performance digital solutions
              that empower businesses, delight users, and drive growth.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <button className="flex items-center gap-2 gradient-bg font-medium px-6 py-3 rounded-full hover:opacity-90 transition">
                View My Work <ArrowRight size={16} />
              </button>
              <button className="flex items-center gap-2 border border-white/15 font-medium px-6 py-3 rounded-full hover:bg-white/5 transition">
                Download CV <Download size={16} />
              </button>
            </div>

            <p className="text-xs tracking-wider text-gray-500 mb-4">TRUSTED BY TECHNOLOGIES</p>
            <div className="flex flex-wrap gap-5 items-center opacity-70">
              {techLogos.map((t) => (
                <span key={t} className="text-sm text-gray-400">{t}</span>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="hero-right relative flex justify-center">
            <div className="relative w-[340px] h-[340px] md:w-[400px] md:h-[400px] rounded-full border border-purple-500/30 flex items-center justify-center">
              <div className="absolute inset-4 rounded-full border border-blue-500/20" />
              <div className="w-[85%] h-[85%] rounded-full bg-gradient-to-b from-purple-900/40 to-blue-900/20 flex items-end justify-center overflow-hidden">
                <div className="w-full h-full bg-[radial-gradient(circle_at_50%_30%,rgba(139,92,246,0.25),transparent_60%)]" />
              </div>

              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[#12121f]/95 border border-white/10 rounded-xl px-4 py-3 text-xs flex items-start gap-2 shadow-xl">
                <Code2 size={16} className="text-purple-400 mt-0.5" />
                <div>
                  <p className="text-white font-medium">Clean Code</p>
                  <p className="text-gray-400">Scalable Solutions</p>
                  <p className="text-gray-400">Better Performance</p>
                </div>
              </div>
            </div>

            {/* floating stat cards */}
            <div className="hidden md:flex flex-col gap-3 absolute right-0 top-0">
              {sideStats.map((s) => (
                <div
                  key={s.label}
                  className="stat-float bg-[#12121f]/90 border border-white/10 rounded-xl px-4 py-2.5 min-w-[130px] backdrop-blur"
                >
                  <p className="gradient-text font-bold text-lg leading-tight">{s.value}</p>
                  <p className="text-gray-400 text-xs leading-tight">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
