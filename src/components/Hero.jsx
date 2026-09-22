import { motion } from "framer-motion";
import { Download, ArrowDown, Sparkles, FolderOpen, Briefcase, FolderKanban, GraduationCap } from "lucide-react";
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

const proofPoints = [
  { icon: Briefcase,      value: "3+",       label: "Internships"     },
  { icon: FolderKanban,   value: "10+",      label: "Projects on GitHub" },
  { icon: GraduationCap,  value: "CGPA 8.50",label: "BCA Graduate"   },
];

const Hero = () => {
  return (
    <section className="hero" id="hero">
      <div className="hero__bg-grid" aria-hidden="true" />
      <div className="hero__bg-orb hero__bg-orb--1" aria-hidden="true" />
      <div className="hero__bg-orb hero__bg-orb--2" aria-hidden="true" />

      <div className="hero__inner container">
        {/* Left — Text */}
        <div className="hero__content">

          {/* Available badge */}
          <motion.div className="hero__badge" variants={fadeUp} initial="hidden" animate="visible" custom={0.1}>
            <Sparkles size={13} />
            Available for opportunities · Open to Relocate
          </motion.div>

          {/* Name */}
          <motion.h1 className="hero__name" variants={fadeUp} initial="hidden" animate="visible" custom={0.2}>
            {personalInfo.name}
          </motion.h1>

          {/* Title line */}
          <motion.div className="hero__title" variants={fadeUp} initial="hidden" animate="visible" custom={0.3}>
            <span className="gradient-text">{personalInfo.title}</span>
            <span className="hero__title-sep" aria-hidden="true"> | </span>
            <span className="hero__title-sub">{personalInfo.subtitle}</span>
          </motion.div>

          {/* Tagline */}
          <motion.p className="hero__tagline" variants={fadeUp} initial="hidden" animate="visible" custom={0.35}>
            Building AI applications that can search, retrieve, reason, and automate real-world tasks.
          </motion.p>

          {/* Proof points */}
          <motion.div className="hero__proof" variants={fadeUp} initial="hidden" animate="visible" custom={0.42}>
            {proofPoints.map(({ icon: Icon, value, label }) => (
              <div key={label} className="hero__proof-item">
                <div className="hero__proof-icon">
                  <Icon size={14} />
                </div>
                <span className="hero__proof-value">{value}</span>
                <span className="hero__proof-label">{label}</span>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div className="hero__actions" variants={fadeUp} initial="hidden" animate="visible" custom={0.5}>
            <motion.a
              href="#projects"
              className="btn-primary hero__btn"
              onClick={(e) => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}
              whileHover={{ scale: 1.04, boxShadow: "0 0 32px rgba(56,189,248,0.45)" }}
              whileTap={{ scale: 0.97 }}
            >
              <FolderOpen size={16} />
              View Projects
            </motion.a>
            <motion.a
              href={resume}
              download
              className="btn-secondary hero__btn"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <Download size={16} />
              Download Resume
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div className="hero__socials" variants={fadeUp} initial="hidden" animate="visible" custom={0.6}>
            <motion.a
              href={personalInfo.github}
              target="_blank" rel="noopener noreferrer"
              className="hero__social-btn"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              aria-label="GitHub"
            >
              <FaGithub size={16} /> GitHub
            </motion.a>
            <motion.a
              href={personalInfo.linkedin}
              target="_blank" rel="noopener noreferrer"
              className="hero__social-btn hero__social-btn--linkedin"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              aria-label="LinkedIn"
            >
              <FaLinkedin size={16} /> LinkedIn
            </motion.a>
          </motion.div>

          {/* Tech tags */}
          <motion.div className="hero__tech" variants={fadeUp} initial="hidden" animate="visible" custom={0.7}>
            {["LangChain", "FastAPI", "RAG", "LLMs", "Python", "React.js"].map((t) => (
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
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}>
          <ArrowDown size={20} />
        </motion.div>
        <span>Scroll down</span>
      </motion.a>
    </section>
  );
};

export default Hero;
