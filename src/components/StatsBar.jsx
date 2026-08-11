import { Briefcase, Users, Trophy, Coffee, Globe2, CheckCircle2 } from 'lucide-react';

const stats = [
  { icon: Briefcase, value: '150+', label: 'Projects Completed' },
  { icon: Users, value: '50+', label: 'Happy Clients' },
  { icon: Trophy, value: '15+', label: 'Industry Awards' },
  { icon: Coffee, value: '25K+', label: 'Cups of Coffee' },
  { icon: Globe2, value: '20+', label: 'Countries Served' },
  { icon: CheckCircle2, value: '99%', label: 'Client Satisfaction' },
];

export default function StatsBar() {
  return (
    <section className="max-w-[1200px] mx-auto px-6">
      <div className="stats-bar bg-[#0d0d18] border border-white/10 rounded-2xl grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-x divide-white/5">
        {stats.map((s) => (
          <div key={s.label} className="stat-item flex flex-col items-center text-center gap-1.5 py-7 px-3">
            <s.icon size={20} className="text-purple-400 mb-1" />
            <p className="text-xl font-bold gradient-text">{s.value}</p>
            <p className="text-xs text-gray-400">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
