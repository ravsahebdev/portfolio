import { Atom, Box, FileCode2, Leaf, Database, Cloud, Container, Share2, Wind } from 'lucide-react';

const skills = [
  { icon: Atom, name: 'React', level: 'Expert' },
  { icon: Box, name: 'Next.js', level: 'Expert' },
  { icon: FileCode2, name: 'TypeScript', level: 'Advanced' },
  { icon: Leaf, name: 'Node.js', level: 'Expert' },
  { icon: Database, name: 'MongoDB', level: 'Advanced' },
  { icon: Cloud, name: 'AWS', level: 'Advanced' },
  { icon: Container, name: 'Docker', level: 'Advanced' },
  { icon: Share2, name: 'GraphQL', level: 'Advanced' },
  { icon: Wind, name: 'Tailwind CSS', level: 'Advanced' },
];

export default function Skills() {
  return (
    <section id="skills" className="max-w-[1200px] mx-auto px-6 py-10">
      <p className="text-xs tracking-wider text-purple-400 font-medium mb-3">MY EXPERTISE</p>
      <h2 className="text-2xl md:text-3xl font-bold mb-8">Technologies &amp; Tools</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-3">
        {skills.map((s) => (
          <div
            key={s.name}
            className="skill-card bg-[#0d0d18] border border-white/10 rounded-xl flex flex-col items-center justify-center text-center gap-2 py-6 px-2 hover:border-purple-500/40 transition"
          >
            <s.icon size={20} className="text-purple-400" />
            <p className="text-sm font-medium">{s.name}</p>
            <p className="text-[11px] text-gray-500">{s.level}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
