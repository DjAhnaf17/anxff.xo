import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaStar } from "react-icons/fa";
import { projects, profile, type Project, type ProjectCategory } from "../data/portfolio";
import SectionHeader from "./SectionHeader";

const FILTERS: ("All" | ProjectCategory)[] = ["All", "Deep Learning", "Machine Learning", "Data Analytics", "Full-Stack"];

const statusClass: Record<NonNullable<Project["status"]>, string> = {
  Live: "live",
  Research: "research",
  "In Progress": "progress",
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  // 3D tilt that follows the pointer
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 200, damping: 20 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    mx.set(x / r.width);
    my.set(y / r.height);
    e.currentTarget.style.setProperty("--mouseX", `${x}px`);
    e.currentTarget.style.setProperty("--mouseY", `${y}px`);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.3) }}
      className={`project-card-wrap ${project.featured ? "featured" : ""}`}
      style={{ perspective: 1000 }}
    >
      <motion.div
        className={`project-card ${project.featured ? "featured" : ""}`}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY }}
      >
        <div className="d-flex justify-content-between align-items-center mb-3">
          <span className="cat-label">{project.category}</span>
          <div className="d-flex align-items-center gap-2">
            {project.featured && (
              <span className="badge-status d-inline-flex align-items-center gap-1" style={{ color: "#ffd166", borderColor: "rgba(255,209,102,.5)" }}>
                <FaStar size={10} /> Featured
              </span>
            )}
            {project.status && <span className={`badge-status ${statusClass[project.status]}`}>{project.status}</span>}
          </div>
        </div>

        <h3 className={`fw-bold mb-1 ${project.featured ? "display-6" : "h4"}`}>{project.title}</h3>
        <p className="mb-3" style={{ color: "var(--accent-blue)", fontWeight: 500 }}>
          {project.tagline}
        </p>
        <p className="mb-3" style={{ color: "var(--muted)", fontSize: project.featured ? "1.05rem" : ".95rem" }}>
          {project.description}
        </p>

        {project.featured && (
          <ul className="highlight-list">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}

        <div className="d-flex flex-wrap gap-2 mb-4 mt-auto">
          {project.tech.map((t) => (
            <span key={t} className="tech-chip">
              {t}
            </span>
          ))}
        </div>

        <div className="d-flex align-items-center gap-4 pt-3" style={{ borderTop: "1px solid var(--card-border)" }}>
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noreferrer" className="project-link">
              <FaGithub /> Code
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer" className="project-link">
              <FaExternalLinkAlt size={12} /> Live demo
            </a>
          )}
          <span className="project-index ms-auto">{project.year}</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

const ProjectsSection = () => {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [liveOnly, setLiveOnly] = useState(false);

  const visible = useMemo(
    () =>
      projects.filter(
        (p) => (filter === "All" || p.category === filter) && (!liveOnly || Boolean(p.live))
      ),
    [filter, liveOnly]
  );

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: projects.length };
    projects.forEach((p) => (c[p.category] = (c[p.category] ?? 0) + 1));
    return c;
  }, []);

  const liveCount = useMemo(() => projects.filter((p) => Boolean(p.live)).length, []);

  return (
    <section id="projects" className="py-5">
      <div className="container py-5">
        <SectionHeader
          eyebrow="03 · Selected work"
          title="Featured"
          highlight="Projects"
          subtitle="Research prototypes, ML products and full-stack platforms, all built and shipped from my GitHub."
        />

        <LayoutGroup>
          <div className="d-flex flex-wrap justify-content-center align-items-center gap-2 mb-5" role="tablist" aria-label="Filter projects">
            {FILTERS.filter((f) => counts[f]).map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`chip ${filter === f ? "active" : ""}`}
                style={{ isolation: "isolate" }}
              >
                {filter === f && <motion.span layoutId="chip-bg" className="chip-active-bg" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
                {f} <span className="opacity-50 ms-1">{counts[f]}</span>
              </button>
            ))}
            <button
              type="button"
              aria-pressed={liveOnly}
              onClick={() => setLiveOnly((v) => !v)}
              className={`chip live-toggle d-inline-flex align-items-center gap-2 ${liveOnly ? "is-on" : ""}`}
            >
              <span className="live-dot" aria-hidden="true" />
              Live only <span className="opacity-50">{liveCount}</span>
            </button>
          </div>

          <motion.div layout className="project-grid">
            <AnimatePresence mode="popLayout">
              {visible.map((p, i) => (
                <ProjectCard key={p.title} project={p} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>

        <div className="text-center mt-5">
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-outline-light rounded-pill px-4 py-2 d-inline-flex align-items-center gap-2">
            <FaGithub /> See everything on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
