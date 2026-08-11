import { Briefcase, Users, Puzzle, GraduationCap, ArrowRight, ChevronRight } from 'lucide-react';

const items = [
  {
    icon: Briefcase,
    title: 'Full Stack Expertise',
    desc: 'End-to-end development from frontend to backend.',
    active: true,
  },
  {
    icon: Users,
    title: 'Agile & Leadership',
    desc: 'Leading teams and delivering results in agile environments.',
  },
  {
    icon: Puzzle,
    title: 'Problem Solver',
    desc: 'Solving complex problems with simple and effective solutions.',
  },
  {
    icon: GraduationCap,
    title: 'Lifelong Learner',
    desc: 'Always exploring new technologies and best practices.',
  },
];

export default function About() {
  return (
    <section id="about" className="max-w-[1200px] mx-auto px-6 py-24">
      <div className="grid lg:grid-cols-2 gap-14 items-start">
        <div className="about-left">
          <p className="text-xs tracking-wider text-purple-400 font-medium mb-3">ABOUT ME</p>
          <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-6">
            I turn ideas into <span className="gradient-text">powerful</span>
            <br />
            digital realities.
          </h2>
          <p className="text-gray-400 leading-relaxed mb-4">
            With over three decades of experience in full-stack development,
            system architecture, and team leadership, I've had the privilege of
            working with startups, enterprises, and global brands to build
            products that make a difference.
          </p>
          <p className="text-gray-400 leading-relaxed mb-8">
            I believe in clean code, thoughtful design, continuous learning,
            and technology that solves real problems.
          </p>

          <div className="flex items-center gap-6">
            <p className="font-signature text-3xl text-purple-300 italic" style={{ fontFamily: 'cursive' }}>
              Ravsaheb Vagre
            </p>
            <button className="flex items-center gap-2 border border-white/15 text-sm font-medium px-5 py-2.5 rounded-full hover:bg-white/5 transition">
              Know More About Me <ArrowRight size={15} />
            </button>
          </div>
        </div>

        <div className="about-right flex flex-col gap-3">
          {items.map((it) => (
            <div
              key={it.title}
              className={`flex items-center justify-between gap-4 rounded-xl px-5 py-4 border transition ${
                it.active
                  ? 'bg-purple-500/10 border-purple-500/40'
                  : 'bg-[#0d0d18] border-white/10 hover:border-white/20'
              }`}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    it.active ? 'gradient-bg' : 'bg-white/5'
                  }`}
                >
                  <it.icon size={18} />
                </div>
                <div>
                  <p className="font-medium text-[15px]">{it.title}</p>
                  <p className="text-sm text-gray-400">{it.desc}</p>
                </div>
              </div>
              {it.active ? (
                <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center shrink-0">
                  <ChevronRight size={16} />
                </div>
              ) : (
                <span className="w-4 h-4 rounded-full border border-white/20 shrink-0" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
