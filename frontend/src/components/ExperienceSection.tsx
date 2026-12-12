import { motion } from "framer-motion";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";
import { education, experience, type TimelineEntry } from "../data/portfolio";
import SectionHeader from "./SectionHeader";

function Initials({ name }: { name: string }) {
  const letters = name
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return <div className="timeline-logo-fallback">{letters}</div>;
}

function Timeline({ items }: { items: TimelineEntry[] }) {
  return (
    <div className="timeline">
      {items.map((item, i) => (
        <motion.div
          key={item.title + item.period}
          className="timeline-item"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
        >
          <span className={`timeline-node ${item.current ? "current" : ""}`} />
          <div className="timeline-card">
            <div className="d-flex gap-3 align-items-start">
              {item.logo ? <img src={item.logo} alt="" className="timeline-logo flex-shrink-0" /> : <Initials name={item.org} />}
              <div className="flex-grow-1">
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-1">
                  <h3 className="h5 fw-bold mb-0">{item.title}</h3>
                  {item.current ? (
                    <span className="status-pill py-1 px-2" style={{ fontSize: ".75rem" }}>
                      <span className="pulse-dot" /> Pursuing
                    </span>
                  ) : null}
                </div>
                <div style={{ color: "var(--accent-blue)", fontWeight: 500 }}>{item.org}</div>
                <div className="mono small mb-2" style={{ color: "var(--muted)" }}>
                  {item.period}
                </div>
                <p className="mb-0" style={{ color: "var(--muted)", fontSize: ".95rem" }}>
                  {item.description}
                </p>
                {item.score && (
                  <span className="tech-chip d-inline-block mt-3">
                    Score · <strong>{item.score}</strong>
                  </span>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-5 position-relative">
      <div className="container py-5">
        <SectionHeader
          eyebrow="02 · Journey"
          title="Education &"
          highlight="Experience"
          subtitle="From teaching code to training models: the path so far."
        />

        <div className="row g-5">
          <div className="col-lg-6">
            <h3 className="h5 d-flex align-items-center gap-2 mb-4" style={{ color: "var(--muted)" }}>
              <FaGraduationCap className="text-neon" /> Education
            </h3>
            <Timeline items={education} />
          </div>
          <div className="col-lg-6">
            <h3 className="h5 d-flex align-items-center gap-2 mb-4" style={{ color: "var(--muted)" }}>
              <FaBriefcase className="text-neon" /> Experience
            </h3>
            <Timeline items={experience} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
