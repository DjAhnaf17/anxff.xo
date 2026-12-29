import { motion } from "framer-motion";
import { FaGraduationCap, FaMapMarkerAlt, FaChartBar, FaDatabase, FaBrain } from "react-icons/fa";
import {
  SiPython, SiPytorch, SiHuggingface, SiScikitlearn, SiPandas, SiNumpy, SiJupyter,
  SiTensorflow, SiPostgresql, SiMysql, SiFlask, SiFastapi, SiStreamlit, SiReact,
  SiNextdotjs, SiTypescript, SiGit, SiDocker, SiLinux, SiPlotly, SiSupabase,
  SiLangchain, SiPrisma, SiThreedotjs, SiVite, SiMaplibre, SiVercel,
  SiGooglegemini, SiGreensock, SiLeaflet, SiWebrtc, SiTailwindcss,
} from "react-icons/si";
import { profile } from "../data/portfolio";
import SectionHeader from "./SectionHeader";
import SkillsOrbit from "./SkillsOrbit";

const skillGroups = [
  {
    title: "AI & Deep Learning",
    items: [
      { name: "PyTorch", icon: <SiPytorch color="#EE4C2C" /> },
      { name: "Hugging Face", icon: <SiHuggingface color="#FFD21E" /> },
      { name: "TensorFlow", icon: <SiTensorflow color="#FF6F00" /> },
      { name: "PyTorch Geometric", icon: <SiPytorch color="#EE4C2C" /> },
      { name: "LangGraph", icon: <SiLangchain color="#39FF14" /> },
      { name: "RAG / ChromaDB", icon: <FaDatabase color="#00f3ff" /> },
      { name: "Gemini 2.5", icon: <SiGooglegemini color="#4285F4" /> },
      { name: "NLP / Transformers", icon: <SiHuggingface color="#FFD21E" /> },
    ],
  },
  {
    title: "Data Science & Analytics",
    items: [
      { name: "Python", icon: <SiPython color="#3776AB" /> },
      { name: "Scikit-learn", icon: <SiScikitlearn color="#F7931E" /> },
      { name: "XGBoost", icon: <FaBrain color="#38bdf8" /> },
      { name: "LightGBM", icon: <FaBrain color="#a855f7" /> },
      { name: "Pandas", icon: <SiPandas color="#7f6df2" /> },
      { name: "NumPy", icon: <SiNumpy color="#4DABCF" /> },
      { name: "Jupyter", icon: <SiJupyter color="#F37626" /> },
      { name: "Plotly", icon: <SiPlotly color="#7A76FF" /> },
      { name: "Power BI", icon: <FaChartBar color="#F2C811" /> },
    ],
  },
  {
    title: "Backend & Databases",
    items: [
      { name: "FastAPI", icon: <SiFastapi color="#009688" /> },
      { name: "Flask", icon: <SiFlask /> },
      { name: "Streamlit", icon: <SiStreamlit color="#FF4B4B" /> },
      { name: "Prisma", icon: <SiPrisma /> },
      { name: "PostgreSQL", icon: <SiPostgresql color="#336791" /> },
      { name: "MySQL", icon: <SiMysql color="#4479A1" /> },
      { name: "Supabase", icon: <SiSupabase color="#3ECF8E" /> },
      { name: "WebRTC", icon: <SiWebrtc color="#38bdf8" /> },
    ],
  },
  {
    title: "Frontend & Tooling",
    items: [
      { name: "React", icon: <SiReact color="#61DAFB" /> },
      { name: "Next.js", icon: <SiNextdotjs /> },
      { name: "TypeScript", icon: <SiTypescript color="#3178C6" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss color="#38BDF8" /> },
      { name: "Vite", icon: <SiVite color="#646CFF" /> },
      { name: "Three.js", icon: <SiThreedotjs /> },
      { name: "GSAP", icon: <SiGreensock color="#88CE02" /> },
      { name: "MapLibre GL", icon: <SiMaplibre color="#396CB2" /> },
      { name: "Leaflet", icon: <SiLeaflet color="#199900" /> },
      { name: "Git", icon: <SiGit color="#F05032" /> },
      { name: "Docker", icon: <SiDocker color="#2496ED" /> },
      { name: "Vercel", icon: <SiVercel /> },
      { name: "Linux", icon: <SiLinux color="#FCC624" /> },
    ],
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-5">
      <div className="container py-5">
        <div className="row g-5 align-items-center">
          <div className="col-lg-7">
            <SectionHeader eyebrow="01 · About" title="Applied AI engineer who" highlight="ships." align="start" />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {profile.about.map((para) => (
                <p key={para.slice(0, 20)} className="fs-5 mb-3" style={{ color: "var(--muted)" }}>
                  {para}
                </p>
              ))}

              <div className="d-flex flex-wrap gap-3 mt-4">
                <span className="status-pill">
                  <FaGraduationCap className="text-neon" /> {profile.currently}
                </span>
                <span className="status-pill">
                  <FaMapMarkerAlt className="text-neon" /> {profile.location}
                </span>
                <span className="status-pill">
                  <span className="pulse-dot" /> Open to internships & research
                </span>
              </div>
            </motion.div>
          </div>
          <div className="col-lg-5 d-none d-md-block" style={{ height: 420 }}>
            <SkillsOrbit />
          </div>
        </div>

        <div className="row g-4 mt-4">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.title}
              className="col-md-6 col-xl-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: gi * 0.08 }}
            >
              <div className="skill-group-title">{group.title}</div>
              <div className="d-flex flex-wrap gap-2">
                {group.items.map((s) => (
                  <span key={s.name} className="skill-pill">
                    {s.icon} {s.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
