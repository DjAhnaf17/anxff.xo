import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { FaChevronRight, FaGithub, FaFileAlt } from "react-icons/fa";
import Magnetic from "./Magnetic";
import { profile, stats } from "../data/portfolio";

const Hero3DModel = lazy(() => import("./Hero3DModel"));

interface HeroProps {
  openResume: () => void;
}

function Typewriter({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    const done = !deleting && text === word;
    const cleared = deleting && text === "";
    const delay = done ? 1600 : cleared ? 300 : deleting ? 40 : 80;

    const t = setTimeout(() => {
      if (done) setDeleting(true);
      else if (cleared) {
        setDeleting(false);
        setI((n) => n + 1);
      } else setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, i, words]);

  return (
    <span className="text-gradient">
      {text}
      <span className="text-neon" style={{ WebkitTextFillColor: "var(--accent-neon)", animation: "blink 1s step-end infinite" }}>
        |
      </span>
    </span>
  );
}

function Counter({ value, decimals = 0, suffix = "" }: { value: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = v.toFixed(decimals) + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, value, decimals, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

const HeroSection = ({ openResume }: HeroProps) => {
  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: "easeOut" as const },
  });

  return (
    <section id="home" className="position-relative min-vh-100 d-flex align-items-center overflow-hidden">
      {/* Aurora glows */}
      <div className="position-absolute" style={{ top: "-10%", left: "-10%", width: 600, height: 600, background: "radial-gradient(circle, rgba(57,255,20,.18), transparent 65%)", filter: "blur(60px)", zIndex: 0 }} />
      <div className="position-absolute" style={{ bottom: "-20%", right: "-10%", width: 700, height: 700, background: "radial-gradient(circle, rgba(0,243,255,.14), transparent 65%)", filter: "blur(70px)", zIndex: 0 }} />

      <div className="container position-relative" style={{ zIndex: 1, paddingTop: "120px", paddingBottom: "60px" }}>
        <div className="row align-items-center g-5">
          <div className="col-lg-7 text-center text-lg-start">
            <motion.div {...fadeUp(0.1)} className="mb-4">
              <span className="status-pill">
                <span className="pulse-dot" />
                Currently: <strong className="text-neon">{profile.currently}</strong>
              </span>
            </motion.div>

            <motion.p {...fadeUp(0.2)} className="mono mb-2" style={{ color: "var(--muted)" }}>
              Hi, I'm
            </motion.p>
            <motion.h1 {...fadeUp(0.3)} className="hero-title fw-bold mb-3" style={{ lineHeight: 1.05 }}>
              {profile.name}
            </motion.h1>
            <motion.div {...fadeUp(0.4)} className="fw-bold mb-4" style={{ fontFamily: "Outfit", fontSize: "clamp(1.5rem, 2.5vw + .5rem, 2.6rem)", minHeight: "1.3em" }}>
              <Typewriter words={profile.roles} />
            </motion.div>
            <motion.p {...fadeUp(0.5)} className="fs-5 mb-5 mx-auto mx-lg-0" style={{ maxWidth: 600, color: "var(--muted)" }}>
              {profile.tagline}
            </motion.p>

            <motion.div {...fadeUp(0.6)} className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-3 mb-5">
              <Magnetic>
                <a href="#projects" className="btn-pill-white text-decoration-none">
                  View Projects <FaChevronRight />
                </a>
              </Magnetic>
              <Magnetic>
                <button onClick={openResume} className="btn btn-outline-light rounded-pill px-4 py-3 fw-bold d-inline-flex align-items-center gap-2">
                  <FaFileAlt /> Résumé
                </button>
              </Magnetic>
              <Magnetic>
                <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-outline-light rounded-pill px-4 py-3 fw-bold d-inline-flex align-items-center gap-2">
                  <FaGithub /> GitHub
                </a>
              </Magnetic>
            </motion.div>

            <motion.div {...fadeUp(0.7)} className="row g-3" style={{ maxWidth: 640 }}>
              {stats.map((s) => (
                <div key={s.label} className="col-6 col-md-3">
                  <div className="stat-card text-center text-lg-start">
                    <div className="stat-value text-gradient">
                      <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
                    </div>
                    <div className="small mt-2" style={{ color: "var(--muted)" }}>
                      {s.label}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            className="col-lg-5 d-none d-lg-block"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
          >
            <Suspense fallback={<div style={{ height: 460 }} />}>
              <Hero3DModel />
            </Suspense>
          </motion.div>
        </div>

        <motion.div
          className="text-center mt-5 d-none d-md-block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          style={{ color: "var(--muted)" }}
        >
          <span className="small">
            Press <span className="kbd">⌘</span> <span className="kbd">K</span> to navigate
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
