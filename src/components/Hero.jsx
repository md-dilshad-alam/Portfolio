import { motion } from "framer-motion";
import { Download, Mail, ArrowDown, Sparkles } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { personalInfo } from "../data/index";
import photo from "../assets/public/photo.jpeg";
import resume from "../assets/public/resume.pdf";
import "./Hero.css";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

const Hero = () => {
  return (
    <section className="hero" id="hero">
      {/* Background grid */}
      <div className="hero__bg-grid" aria-hidden="true" />
      <div className="hero__bg-orb hero__bg-orb--1" aria-hidden="true" />
      <div className="hero__bg-orb hero__bg-orb--2" aria-hidden="true" />

      <div className="hero__inner container">
        {/* Left — Text */}
        <div className="hero__content">
          <motion.div
            className="hero__badge"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.1}
          >
            <Sparkles size={13} />
            Available for opportunities
          </motion.div>

          <motion.h1
            className="hero__name"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.2}
          >
            {personalInfo.name}
          </motion.h1>

          <motion.div
            className="hero__title"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.3}
          >
            <span className="gradient-text">{personalInfo.title}</span>
            <span className="hero__title-sep" aria-hidden="true"> · </span>
            <span className="gradient-text">{personalInfo.subtitle}</span>
          </motion.div>

          <motion.p
            className="hero__tagline"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.4}
          >
            {personalInfo.tagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="hero__actions"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.5}
          >
            <motion.a
              href={resume}
              download="Md_Dilshad_Alam_Resume.pdf"
              className="btn-primary hero__btn"
              whileHover={{ scale: 1.04, boxShadow: "0 0 32px rgba(56,189,248,0.45)" }}
              whileTap={{ scale: 0.97 }}
            >
              <Download size={16} />
              Download Resume
            </motion.a>
            <motion.a
              href="#contact"
              className="btn-secondary hero__btn"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <Mail size={16} />
              Contact Me
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="hero__socials"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.6}
          >
            <span className="hero__socials-label">Find me on</span>
            <div className="hero__social-links">
              <motion.a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-link"
                whileHover={{ scale: 1.15, y: -3 }}
                whileTap={{ scale: 0.92 }}
                aria-label="GitHub"
              >
                <FaGithub size={18} />
              </motion.a>
              <motion.a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-link"
                whileHover={{ scale: 1.15, y: -3 }}
                whileTap={{ scale: 0.92 }}
                aria-label="LinkedIn"
              >
                <FaLinkedin size={18} />
              </motion.a>
            </div>
          </motion.div>

          {/* Tech stack tags */}
          <motion.div
            className="hero__tech"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.7}
          >
            {["LangChain", "FastAPI", "RAG", "LLMs", "React", "Next.js"].map((t) => (
              <span key={t} className="hero__tech-tag">{t}</span>
            ))}
          </motion.div>
        </div>

        {/* Right — Image */}
        <motion.div
          className="hero__image-wrapper"
          initial={{ opacity: 0, x: 60, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__image-glow" aria-hidden="true" />
          <div className="hero__image-ring" aria-hidden="true" />
          <motion.img
            src={photo}
            alt="Md Dilshad Alam — AI Engineer"
            className="hero__image"
            loading="eager"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.4 }}
          />

          {/* Floating badge */}
          <motion.div
            className="hero__float-badge hero__float-badge--ai"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="hero__float-dot" />
            <span>AI Engineer</span>
          </motion.div>

          <motion.div
            className="hero__float-badge hero__float-badge--open"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          >
            <div className="hero__float-dot hero__float-dot--green" />
            <span>Open to Work</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        className="hero__scroll"
        onClick={(e) => { e.preventDefault(); document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }); }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        aria-label="Scroll to About section"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={20} />
        </motion.div>
        <span>Scroll down</span>
      </motion.a>
    </section>
  );
};

export default Hero;
