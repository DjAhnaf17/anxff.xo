import { useEffect } from "react";
import { motion } from "framer-motion";

// Intro: a small neural network wires itself up, a signal fires through it,
// then the name resolves and the screen splits open. ~1.8s total.

const LAYERS = [3, 5, 5, 2];
const VB_W = 320;
const VB_H = 200;
const DURATION_MS = 1800;
const NEON = "#39FF14";
const CYAN = "#00f3ff";

interface Node { x: number; y: number; layer: number }
interface Edge { from: Node; to: Node; layer: number; key: string }

function buildNetwork() {
  const nodes: Node[][] = LAYERS.map((count, li) => {
    const x = 40 + (li * (VB_W - 80)) / (LAYERS.length - 1);
    return Array.from({ length: count }, (_, i) => ({
      x,
      y: VB_H / 2 + (i - (count - 1) / 2) * 34,
      layer: li,
    }));
  });
  const edges: Edge[] = [];
  for (let l = 0; l < nodes.length - 1; l++) {
    nodes[l].forEach((a, i) =>
      nodes[l + 1].forEach((b, j) => edges.push({ from: a, to: b, layer: l, key: `${l}-${i}-${j}` }))
    );
  }
  return { nodes: nodes.flat(), edges };
}

const { nodes, edges } = buildNetwork();
const NAME = "Jawwad Ahnaf";

interface BootLoaderProps {
  onComplete: () => void;
}

export default function BootLoader({ onComplete }: BootLoaderProps) {
  useEffect(() => {
    const t = setTimeout(onComplete, DURATION_MS);
    const skip = () => onComplete();
    window.addEventListener("keydown", skip, { once: true });
    window.addEventListener("pointerdown", skip, { once: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
  }, [onComplete]);

  const panel = (side: "top" | "bottom") => ({
    position: "absolute" as const,
    left: 0,
    right: 0,
    height: "50.5%",
    [side]: 0,
    background: "#050505",
  });

  return (
    <motion.div
      className="boot-loader"
      style={{ position: "fixed", inset: 0, zIndex: 10000, overflow: "hidden", cursor: "pointer" }}
      aria-label="Loading portfolio"
      role="status"
    >
      {/* Split curtain: the two halves slide apart on exit */}
      <motion.div style={panel("top")} exit={{ y: "-100%" }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }} />
      <motion.div style={panel("bottom")} exit={{ y: "100%" }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }} />

      <motion.div
        className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column align-items-center justify-content-center"
        exit={{ opacity: 0, scale: 0.92, filter: "blur(6px)" }}
        transition={{ duration: 0.35 }}
      >
        {/* Ambient glow */}
        <div
          className="position-absolute"
          style={{ width: 520, height: 520, background: `radial-gradient(circle, ${NEON}22, transparent 65%)`, filter: "blur(40px)" }}
        />

        <svg viewBox={`0 0 ${VB_W} ${VB_H}`} style={{ width: "min(440px, 86vw)", overflow: "visible", position: "relative" }}>
          <defs>
            <linearGradient id="edge-grad" x1="0" x2="1">
              <stop offset="0%" stopColor={NEON} />
              <stop offset="100%" stopColor={CYAN} />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2.5" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Connections draw in layer by layer */}
          {edges.map((e) => (
            <motion.line
              key={e.key}
              x1={e.from.x}
              y1={e.from.y}
              x2={e.to.x}
              y2={e.to.y}
              stroke="url(#edge-grad)"
              strokeWidth={0.6}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: [0, 0.55, 0.25] }}
              transition={{ duration: 0.35, delay: 0.15 + e.layer * 0.16, ease: "easeOut" }}
            />
          ))}

          {/* Signal pulse travelling through the network */}
          {edges
            .filter((_, i) => i % 3 === 0)
            .map((e) => (
              <motion.circle
                key={`p-${e.key}`}
                r={1.6}
                fill={CYAN}
                filter="url(#glow)"
                initial={{ cx: e.from.x, cy: e.from.y, opacity: 0 }}
                animate={{ cx: e.to.x, cy: e.to.y, opacity: [0, 1, 0] }}
                transition={{ duration: 0.3, delay: 0.7 + e.layer * 0.14, ease: "easeIn" }}
              />
            ))}

          {/* Neurons */}
          {nodes.map((n, i) => {
            const isOutput = n.layer === LAYERS.length - 1;
            return (
              <motion.circle
                key={i}
                cx={n.x}
                cy={n.y}
                r={isOutput ? 6 : 4.5}
                fill="#050505"
                stroke={isOutput ? CYAN : NEON}
                strokeWidth={1.6}
                filter="url(#glow)"
                initial={{ scale: 0, opacity: 0 }}
                animate={
                  isOutput
                    ? { scale: [0, 1, 1.5, 1], opacity: 1, fill: ["#050505", "#050505", CYAN, "#050505"] }
                    : { scale: 1, opacity: 1 }
                }
                transition={
                  isOutput
                    ? { duration: 0.9, delay: 0.55, times: [0, 0.3, 0.75, 1] }
                    : { type: "spring", stiffness: 400, damping: 18, delay: 0.05 + n.layer * 0.12 + i * 0.012 }
                }
                style={{ transformOrigin: `${n.x}px ${n.y}px` }}
              />
            );
          })}
        </svg>

        {/* Name resolves letter by letter */}
        <div className="mt-4 position-relative" style={{ fontFamily: "Outfit, sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem, 4vw, 2.6rem)", letterSpacing: "-0.02em", color: "#fff" }}>
          {NAME.split("").map((ch, i) => (
            <motion.span
              key={i}
              style={{ display: "inline-block", whiteSpace: "pre" }}
              initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.4, delay: 0.75 + i * 0.03, ease: "easeOut" }}
            >
              {ch}
            </motion.span>
          ))}
        </div>

        <motion.div
          className="mt-2 position-relative"
          style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: ".8rem", letterSpacing: ".25em", textTransform: "uppercase", color: NEON }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.85 }}
          transition={{ delay: 1.1, duration: 0.4 }}
        >
          Applied AI Engineer · ML Engineer
        </motion.div>

        {/* Progress line */}
        <div className="position-relative mt-4" style={{ width: 180, height: 2, background: "rgba(255,255,255,.08)", borderRadius: 2, overflow: "hidden" }}>
          <motion.div
            style={{ height: "100%", background: `linear-gradient(90deg, ${NEON}, ${CYAN})`, transformOrigin: "0% 50%" }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: DURATION_MS / 1000 - 0.1, ease: [0.65, 0, 0.35, 1] }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
