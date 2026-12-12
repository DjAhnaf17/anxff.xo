import { motion } from "framer-motion";

interface Props {
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle?: string;
  align?: "center" | "start";
}

export default function SectionHeader({ eyebrow, title, highlight, subtitle, align = "center" }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`mb-5 text-${align}`}
    >
      <div className="section-eyebrow mb-2">{eyebrow}</div>
      <h2 className="section-title fw-bold mb-3">
        {title} <span className="text-gradient">{highlight}</span>
      </h2>
      {subtitle && (
        <p className={`text-muted-2 fs-5 mb-0 ${align === "center" ? "mx-auto" : ""}`} style={{ maxWidth: 640, color: "var(--muted)" }}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
