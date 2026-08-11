import { ArrowRight, ExternalLink } from 'lucide-react';

const projects = [
  {
    tag: 'SaaS Platform',
    title: 'Analytics Dashboard',
    desc: 'Real-time analytics dashboard for business intelligence and reporting.',
    stack: 'React, TypeScript, MongoDB',
    from: 'from-fuchsia-700/40',
  },
  {
    tag: 'E-commerce',
    title: 'E-Commerce Platform',
    desc: 'Full-featured e-commerce solution with payment integration.',
    stack: 'Next.js, Stripe, PostgreSQL, Tailwind CSS',
    from: 'from-purple-700/40',
  },
  {
    tag: 'Web Application',
    title: 'Project Management Tool',
    desc: 'Team collaboration and project management tool with real-time updates.',
    stack: 'React, Node.js, Socket.io, MongoDB',
    from: 'from-indigo-700/40',
  },
  {
    tag: 'FinTech',
    title: 'Mobile Banking App',
    desc: 'Secure mobile banking application with biometric authentication.',
    stack: 'React Native, Node.js, AWS, PostgreSQL',
    from: 'from-violet-700/40',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="max-w-[1200px] mx-auto px-6 py-16">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-xs tracking-wider text-purple-400 font-medium mb-3">FEATURED PROJECTS</p>
          <h2 className="text-2xl md:text-3xl font-bold">Some of my recent work</h2>
        </div>
        <a href="#projects" className="hidden sm:flex items-center gap-1 text-sm text-purple-300 hover:text-purple-200">
          View All Projects <ArrowRight size={15} />
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {projects.map((p) => (
          <div
            key={p.title}
            className="project-card bg-[#0d0d18] border border-white/10 rounded-xl overflow-hidden hover:border-purple-500/40 transition group"
          >
            <div className={`h-36 bg-gradient-to-br ${p.from} to-[#0d0d18] relative`}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.08),transparent_60%)]" />
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <ExternalLink size={14} />
              </div>
            </div>
            <div className="p-4">
              <p className="text-[11px] text-purple-400 mb-1">{p.tag}</p>
              <h3 className="font-semibold text-[15px] mb-1.5">{p.title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed mb-3">{p.desc}</p>
              <p className="text-[11px] text-gray-500">{p.stack}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
