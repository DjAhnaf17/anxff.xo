import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaArrowRight, FaCode, FaEnvelope, FaFileAlt, FaGithub, FaLinkedin, FaMoon, FaSearch } from "react-icons/fa";
import { profile, projects } from "../data/portfolio";

interface Props {
  open: boolean;
  setOpen: (v: boolean) => void;
  openResume: () => void;
  toggleTheme: () => void;
}

interface Action {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: React.ReactNode;
  run: () => void;
}

const go = (hash: string) => document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
const open = (url: string) => window.open(url, "_blank", "noopener,noreferrer");

export default function CommandPalette({ open: isOpen, setOpen, openResume, toggleTheme }: Props) {
  // Global ⌘K / Ctrl+K
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!isOpen);
      } else if (e.key === "Escape" && isOpen) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, setOpen]);

  return (
    <AnimatePresence>
      {isOpen && <PaletteBody setOpen={setOpen} openResume={openResume} toggleTheme={toggleTheme} />}
    </AnimatePresence>
  );
}

function PaletteBody({ setOpen, openResume, toggleTheme }: Omit<Props, "open">) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions: Action[] = useMemo(
    () => [
      ...[
        ["#home", "Home"],
        ["#about", "About & Skills"],
        ["#experience", "Education & Experience"],
        ["#projects", "Projects"],
        ["#github", "GitHub activity"],
        ["#contact", "Contact"],
      ].map(([hash, label]) => ({
        id: hash,
        group: "Navigate",
        label,
        icon: <FaArrowRight />,
        run: () => go(hash),
      })),
      ...projects.map((p) => ({
        id: p.title,
        group: "Projects",
        label: p.title,
        hint: p.tagline,
        icon: <FaCode />,
        run: () => open(p.live ?? p.repo ?? profile.github),
      })),
      { id: "resume", group: "Actions", label: "Open résumé", icon: <FaFileAlt />, run: openResume },
      {
        id: "email",
        group: "Actions",
        label: "Copy email address",
        hint: profile.email,
        icon: <FaEnvelope />,
        run: () => {
          navigator.clipboard?.writeText(profile.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        },
      },
      { id: "theme", group: "Actions", label: "Toggle light / dark theme", icon: <FaMoon />, run: toggleTheme },
      { id: "gh", group: "Links", label: "GitHub", hint: `@${profile.githubUser}`, icon: <FaGithub />, run: () => open(profile.github) },
      { id: "li", group: "Links", label: "LinkedIn", icon: <FaLinkedin />, run: () => open(profile.linkedin) },
    ],
    [openResume, toggleTheme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((a) => `${a.label} ${a.hint ?? ""} ${a.group}`.toLowerCase().includes(q));
  }, [actions, query]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const runAction = (a: Action) => {
    a.run();
    if (a.id !== "email") setOpen(false);
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && filtered[active]) {
      runAction(filtered[active]);
    }
  };

  let lastGroup = "";

  return (
        <motion.div className="cmdk-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
          <motion.div
            className="cmdk"
            role="dialog"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="d-flex align-items-center ps-3">
              <FaSearch style={{ color: "var(--muted)" }} />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                onKeyDown={onInputKey}
                placeholder="Search sections, projects, actions…"
                aria-label="Search"
              />
              <span className="kbd me-3">esc</span>
            </div>
            <div className="cmdk-list">
              {filtered.length === 0 && <div className="p-4 text-center" style={{ color: "var(--muted)" }}>No results.</div>}
              {filtered.map((a, i) => {
                const header = a.group !== lastGroup ? a.group : null;
                lastGroup = a.group;
                return (
                  <div key={a.id}>
                    {header && <div className="cmdk-group">{header}</div>}
                    <button className={`cmdk-item ${i === active ? "active" : ""}`} onMouseEnter={() => setActive(i)} onClick={() => runAction(a)}>
                      <span className="opacity-75">{a.icon}</span>
                      <span className="flex-grow-1">{a.label}</span>
                      {a.id === "email" && copied ? (
                        <span className="small text-neon">Copied!</span>
                      ) : (
                        a.hint && <span className="small text-truncate" style={{ color: "var(--muted)", maxWidth: 220 }}>{a.hint}</span>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
  );
}
