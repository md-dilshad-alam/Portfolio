import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Zap } from "lucide-react";
import { navLinks } from "../data/index";
import { HireMeModal } from "./Contact";
import "./Header.css";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [hireMeOpen, setHireMeOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Prevent body scroll when modal open
  useEffect(() => {
    document.body.style.overflow = hireMeOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [hireMeOpen]);

  const handleNavClick = (href) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        className={`header ${scrolled ? "header--scrolled" : ""}`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="header__inner">
          {/* Logo */}
          <motion.a
            href="#"
            className="header__logo"
            whileHover={{ scale: 1.02 }}
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          >
            <div className="header__logo-icon">
              <Zap size={16} />
            </div>
            <div className="header__logo-name">
              <span className="header__logo-first">Md Dilshad</span>
              <span className="header__logo-last"> Alam</span>
            </div>
          </motion.a>

          {/* Desktop Nav */}
          <nav className="header__nav" aria-label="Main navigation">
            {navLinks.map((link) => (
              <motion.a
                key={link.href}
                href={link.href}
                className={`header__nav-link ${activeSection === link.href.replace("#", "") ? "header__nav-link--active" : ""}`}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                whileHover={{ y: -1 }}
                transition={{ duration: 0.15 }}
              >
                {link.label}
                {activeSection === link.href.replace("#", "") && (
                  <motion.span
                    className="header__nav-indicator"
                    layoutId="nav-indicator"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </motion.a>
            ))}
          </nav>

          {/* CTA */}
          <div className="header__actions">
            <motion.button
              className="header__cta"
              onClick={() => setHireMeOpen(true)}
              whileHover={{ scale: 1.04, boxShadow: "0 0 24px rgba(56,189,248,0.4)" }}
              whileTap={{ scale: 0.97 }}
            >
              Hire Me
            </motion.button>

            {/* Mobile hamburger */}
            <motion.button
              className="header__hamburger"
              onClick={() => setMenuOpen((p) => !p)}
              whileTap={{ scale: 0.9 }}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="header__mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <nav className="header__mobile-nav">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    className={`header__mobile-link ${activeSection === link.href.replace("#", "") ? "header__mobile-link--active" : ""}`}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    {link.label}
                  </motion.a>
                ))}
                <motion.button
                  className="header__mobile-cta"
                  onClick={() => { setMenuOpen(false); setHireMeOpen(true); }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navLinks.length * 0.06 }}
                >
                  Hire Me
                </motion.button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Hire Me Modal */}
      {hireMeOpen && <HireMeModal onClose={() => setHireMeOpen(false)} />}
    </>
  );
};

export default Header;
