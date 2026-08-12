import { Send, ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="section cta-section">
      <div className="container">
        <div className="cta-banner">
          <div className="cta-banner__left">
            <div className="cta-banner__icon">
              <Send size={20} />
            </div>

            <div>
              <h3 className="cta-banner__title">
                Have an idea? Let’s build it.
              </h3>

              <p className="cta-banner__desc">
                Whether you’re looking to build a website, improve an existing
                interface, or bring a new idea to life, I’d love to hear about
                it.
              </p>
            </div>
          </div>

          <button className="btn btn--white">
            Let's Connect <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
