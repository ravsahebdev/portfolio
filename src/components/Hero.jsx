import { ArrowRight, Code2 } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import heroImg from "../assets/hero.png";
import Counter from "./Counter";
const sideStats = [
  { value: 6, suffix: "+", label: "Featured Projects" },
  { value: 46, suffix: "", label: "Repositories" },
  { value: 329, suffix: "", label: "GitHub Contributions" },
  { value: 1, suffix: "", label: "Certification" },
];

const techLogos = [
  "React",
  "JavaScript",
  "Tailwind CSS",
  "Git",
  "GitHub",
  "Vite",
  "REST APIs",
];

export default function Hero() {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToProjects = () => {
    if (location.pathname === "/") {
      document.querySelector("#projects")?.scrollIntoView({
        behavior: "smooth",
      });
    } else {
      navigate("/#projects");
    }
  };

  const scrollToContact = () => {
    if (location.pathname === "/") {
      document.querySelector("#contact")?.scrollIntoView({
        behavior: "smooth",
      });
    } else {
      navigate("/#contact");
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero__glow" />

      <div className="container hero__grid">
        {/* Left */}
        <div className="hero-left">
          <span className="badge">FRONTEND DEVELOPER</span>

          <h1 className="hero__title">
            Turning Ideas Into
            <br />
            <span className="gradient-text">Fast, Interactive</span>
            <br />
            Web Experiences.
            <span className="cursor-blink">_</span>
          </h1>

          <p className="hero__desc">
            I build modern web experiences where thoughtful design meets clean,
            purposeful code. Focused on creating interfaces that are fast,
            responsive, interactive, and easy to use.
          </p>

          <div className="hero__cta">
            <button className="btn btn--gradient" onClick={scrollToProjects}>
              View My Work <ArrowRight size={16} />
            </button>

            <button className="btn btn--outline" onClick={scrollToContact}>
              Let's Connect <ArrowRight size={16} />
            </button>
          </div>

          {/* Trusted Tech Stack */}
          <div className="trusted-stack">
            <p className="eyebrow">TRUSTED TECH STACK</p>

            <div className="tech-marquee">
              <div className="tech-marquee__track">
                {[...techLogos, ...techLogos].map((tech, index) => (
                  <span key={`${tech}-${index}`} className="tech-marquee__item">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="hero-right">
          <div className="orbit">
            <div className="orbit__ring orbit__ring--inner" />

            <div className="orbit__photo-wrap">
              <img
                src={heroImg}
                alt="Ravsaheb Ashok Vagre"
                className="orbit__photo"
              />
            </div>

            <div className="orbit__card">
              <Code2 size={16} className="icon--purple" />

              <div>
                <p className="orbit__card-title">Clean Code</p>
                <p className="orbit__card-sub">Scalable Solutions</p>
                <p className="orbit__card-sub">Better Performance</p>
              </div>
            </div>
          </div>

          {/* Real stats */}
          <div className="stat-float-col">
            {sideStats.map((s) => (
              <div key={s.label} className="stat-float">
                <p className="stat-float__value">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="stat-float__label">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
