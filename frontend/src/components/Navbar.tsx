import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaLinkedin, FaGithub, FaBars, FaTimes, FaSun, FaMoon, FaSearch } from "react-icons/fa";
import Magnetic from "./Magnetic";
import { profile } from "../data/portfolio";

interface NavbarProps {
  openResume: () => void;
  openPalette: () => void;
  theme: string;
  toggleTheme: () => void;
}

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Journey", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "GitHub", href: "#github" },
  { name: "Contact", href: "#contact" },
];

const Navbar = ({ openResume, openPalette, theme, toggleTheme }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleResize = () => window.innerWidth >= 992 && setIsOpen(false);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    const handleKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    const ids = ["home", ...navLinks.map((l) => l.href.slice(1))];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const iconBtn = "btn fs-5 transition hover-gradient p-1 border-0 text-adaptive";

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="navbar navbar-expand-lg fixed-top"
      style={{
        backgroundColor: scrolled || isOpen ? "var(--nav-bg)" : "transparent",
        backdropFilter: scrolled || isOpen ? "blur(14px)" : "none",
        borderBottom: `1px solid ${scrolled ? "var(--border-color)" : "transparent"}`,
        transition: "background-color .3s, border-color .3s",
        zIndex: 1000,
      }}
    >
      <div className="container py-2 d-flex align-items-center justify-content-between">
        <a href="#home" className="fw-bold fs-4 text-decoration-none text-adaptive" style={{ fontFamily: "Outfit" }}>
          {profile.handle.split(".")[0]}.<span className="text-neon">{profile.handle.split(".")[1]}</span>
        </a>

        {/* Desktop */}
        <ul className="navbar-nav d-none d-lg-flex flex-row gap-4 align-items-center mb-0">
          {navLinks.map((link) => (
            <li className="nav-item" key={link.name}>
              <a className={`nav-link ${active === link.href ? "active-link" : ""}`} href={link.href}>
                {link.name}
              </a>
            </li>
          ))}
          <li className="nav-item">
            <button onClick={openResume} className="btn nav-link p-0 text-neon">
              Résumé
            </button>
          </li>
        </ul>

        <div className="d-flex align-items-center gap-2">
          <button
            onClick={openPalette}
            className="btn d-none d-md-inline-flex align-items-center gap-2 rounded-pill px-3 py-1 text-adaptive"
            style={{ border: "1px solid var(--card-border)", fontSize: ".85rem" }}
            aria-label="Open command palette"
          >
            <FaSearch size={12} /> Search <span className="kbd">⌘K</span>
          </button>
          <Magnetic>
            <a href={profile.github} target="_blank" rel="noreferrer" className={`${iconBtn} d-none d-sm-inline-block`} aria-label="GitHub">
              <FaGithub />
            </a>
          </Magnetic>
          <Magnetic>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className={`${iconBtn} d-none d-sm-inline-block`} aria-label="LinkedIn">
              <FaLinkedin />
            </a>
          </Magnetic>
          <Magnetic>
            <button onClick={toggleTheme} className={iconBtn} aria-label="Toggle theme">
              {theme === "dark" ? <FaSun /> : <FaMoon />}
            </button>
          </Magnetic>
          <button className="btn p-0 border-0 fs-3 d-lg-none text-adaptive ms-2" onClick={() => setIsOpen(!isOpen)} aria-label="Menu">
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
              className="d-lg-none position-fixed start-0 end-0 bottom-0"
              style={{
                top: "64px",
                backgroundColor: "rgba(0, 0, 0, 0.55)",
                backdropFilter: "blur(6px)",
                zIndex: -1,
              }}
              aria-hidden="true"
            />
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="w-100 d-lg-none overflow-hidden"
              style={{
                backgroundColor: "var(--primary-bg)",
                borderTop: "1px solid var(--card-border)",
                borderBottom: "1px solid var(--border-color)",
                boxShadow: "0 20px 45px rgba(0, 0, 0, 0.55)",
              }}
            >
              <div className="container py-4">
                <ul className="navbar-nav gap-2 text-center">
                  {navLinks.map((link) => (
                    <li className="nav-item" key={link.name}>
                      <a
                        className={`nav-link fs-5 py-2 ${active === link.href ? "active-link" : ""}`}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                  <li className="nav-item pt-2">
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        openResume();
                      }}
                      className="btn rounded-pill px-4 py-2 fw-semibold"
                      style={{
                        backgroundColor: "var(--accent-neon)",
                        color: "#050505",
                        fontSize: "1rem",
                      }}
                    >
                      View Résumé
                    </button>
                  </li>
                </ul>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
