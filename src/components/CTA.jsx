import { Send, ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="max-w-[1200px] mx-auto px-6 pb-16">
      <div className="cta-banner gradient-bg rounded-2xl px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center shrink-0">
            <Send size={20} />
          </div>
          <div>
            <h3 className="text-xl font-bold">Have a project in mind?</h3>
            <p className="text-sm text-white/80">
              Let's build something great together and bring your ideas to life.
            </p>
          </div>
        </div>
        <button className="flex items-center gap-2 bg-white text-purple-700 font-medium px-6 py-3 rounded-full hover:bg-gray-100 transition shrink-0">
          Get In Touch <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}
