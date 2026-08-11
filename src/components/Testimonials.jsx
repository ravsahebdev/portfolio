import { Quote, ArrowRight } from 'lucide-react';

const brands = ['Google', 'Microsoft', 'Amazon', 'Airbnb', 'Meta', 'Netflix'];

export default function Testimonials() {
  return (
    <section id="testimonials" className="max-w-[1200px] mx-auto px-6 pb-10">
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="testimonial-card bg-[#0d0d18] border border-white/10 rounded-xl p-6 relative">
          <Quote className="text-purple-500/40 mb-3" size={28} />
          <p className="text-xs tracking-wider text-purple-400 font-medium mb-1">WHAT CLIENTS SAY</p>
          <p className="text-gray-300 leading-relaxed mb-6">
            "Ravsaheb is an exceptional developer and leader. His technical
            expertise, problem-solving skills, and dedication to delivery are
            unmatched."
          </p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full gradient-bg" />
            <div>
              <p className="font-medium text-sm">— Sarah Johnson</p>
              <p className="text-xs text-gray-500">CTO, TechCorp Global</p>
            </div>
          </div>
        </div>

        <div className="brands-card bg-[#0d0d18] border border-white/10 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs tracking-wider text-purple-400 font-medium mb-4">
              I'VE WORKED WITH AMAZING PEOPLE
            </p>
            <div className="grid grid-cols-3 gap-4">
              {brands.map((b) => (
                <span key={b} className="text-gray-400 text-sm font-medium text-center">
                  {b}
                </span>
              ))}
            </div>
          </div>
          <div className="flex justify-end mt-6">
            <button className="w-9 h-9 rounded-full gradient-bg flex items-center justify-center">
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
