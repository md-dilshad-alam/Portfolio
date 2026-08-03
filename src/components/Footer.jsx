import { motion } from "framer-motion";
import { ArrowUp, Zap, Heart } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { personalInfo, navLinks } from "../data/index";
import "./Footer.css";

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="footer">
      <div className="footer__top-border" aria-hidden="true" />
      <div className="container">
        <div className="footer__inner">
          {/* Left */}
          <div className="footer__left">
            <div className="footer__logo">
              <div className="footer__logo-icon">
                <Zap size={14} />
              </div>
              <div className="footer__logo-name">
                <span className="footer__logo-first">Md Dilshad</span>
                <span className="footer__logo-last"> Alam</span>
              </div>
            </div>
            <p className="footer__tagline">{personalInfo.title} · {personalInfo.subtitle}</p>
            <p className="footer__loc">{personalInfo.location}</p>
          </div>

          {/* Center — Nav */}
          <nav className="footer__nav" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="footer__nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  const id = link.href.replace("#", "");
                  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right — Socials */}
          <div className="footer__right">
            <div className="footer__socials">
              <motion.a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social"
                aria-label="GitHub"
                whileHover={{ scale: 1.15, y: -3 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaGithub size={18} />
              </motion.a>
              <motion.a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social"
                aria-label="LinkedIn"
                whileHover={{ scale: 1.15, y: -3 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaLinkedin size={18} />
              </motion.a>
            </div>

            <motion.button
              className="footer__back-top"
              onClick={scrollToTop}
              aria-label="Back to top"
              whileHover={{ scale: 1.1, boxShadow: "0 0 24px rgba(56,189,248,0.4)" }}
              whileTap={{ scale: 0.9 }}
            >
              <ArrowUp size={16} />
            </motion.button>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer__bottom">
          <p className="footer__copy">
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
          <p className="footer__credit">
            Built with <Heart size={12} className="footer__heart" /> using React + Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
