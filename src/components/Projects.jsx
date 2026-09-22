import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  ExternalLink, FileText, DatabaseZap, FolderOpen, Star,
  Radio, Users, Bot, Code2, Globe, Cloud, ShoppingCart,
  ChevronRight, X, ArrowRight, Search, CheckCircle2,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projectsData } from "../data/index";
import ragImage from "../assets/public/Rag-iamge.png";
import socialImage from "../assets/public/social-media-iamge.png";
import portfolioImage from "../assets/public/portfolio.png";
import aiChatbotImage from "../assets/public/ai-chatbot.png";
import aiAgentImage from "../assets/public/ai-agent.png";
import gppImage from "../assets/public/3gpp.png";
import groceryImage from "../assets/public/grocery.png";
import weatherImage from "../assets/public/weather.png";
import "./Projects.css";

const iconMap = {
  FileText, DatabaseZap, FolderOpen, Radio, Users,
  Bot, Code2, Globe, Cloud, ShoppingCart, Search,
};

const imageMap = {
  rag: ragImage,
  social: socialImage,
  portfolio: portfolioImage,
  aiChatbot: aiChatbotImage,
  aiAgent: aiAgentImage,
  gpp: gppImage,
  grocery: groceryImage,
  weather: weatherImage,
};

// ---- Project Modal ----
const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;
  const Icon = iconMap[project.icon] || FolderOpen;
  const previewImg = project.image ? imageMap[project.image] : null;

  return (
    <AnimatePresence>
      <motion.div
        className="modal__overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        aria-modal="true"
        role="dialog"
      >
        <motion.div
          className="modal__box"
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.96 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close */}
          <button className="modal__close" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>

          {/* Header */}
          <div className="modal__header" style={{ background: project.gradient }}>
            {previewImg ? (
              <img src={previewImg} alt={project.title} className="modal__header-img" />
            ) : (
              <div className="modal__header-icon">
                <Icon size={36} color="#0F172A" />
              </div>
            )}
            <div className="modal__header-overlay" style={{ background: project.gradient }} />
            <div className="modal__header-content">
              <span className="modal__subtitle">{project.subtitle}</span>
              <h2 className="modal__title">{project.title}</h2>
            </div>
          </div>

          {/* Body */}
          <div className="modal__body">
            {/* Problem / Solution */}
            {project.problem && (
              <div className="modal__ps-grid">
                <div className="modal__ps-card modal__ps-card--problem">
                  <h4 className="modal__section-label">Problem</h4>
                  <p>{project.problem}</p>
                </div>
                <div className="modal__ps-card modal__ps-card--solution">
                  <h4 className="modal__section-label">Solution</h4>
                  <p>{project.solution}</p>
                </div>
              </div>
            )}

            {/* Architecture */}
            {project.architecture?.length > 0 && (
              <div className="modal__section">
                <h4 className="modal__section-label">Architecture</h4>
                <div className="modal__arch">
                  {project.architecture.map((step, i) => (
                    <div key={i} className="modal__arch-step">
                      <div className="modal__arch-dot" style={{ background: project.glowColor.replace("0.3", "1") }} />
                      <span>{step}</span>
                      {i < project.architecture.length - 1 && (
                        <ArrowRight size={13} className="modal__arch-arrow" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Key Engineering */}
            {project.keyEngineering?.length > 0 && (
              <div className="modal__section">
                <h4 className="modal__section-label">Key Engineering Work</h4>
                <div className="modal__key-grid">
                  {project.keyEngineering.map((k, i) => (
                    <div key={i} className="modal__key-item">
                      <CheckCircle2 size={14} style={{ color: project.glowColor.replace("0.3","1") }} />
                      <span>{k}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tech */}
            <div className="modal__section">
              <h4 className="modal__section-label">Tech Stack</h4>
              <div className="modal__tech">
                {project.tech.map((t) => (
                  <span key={t} className="modal__tech-tag"
                    style={{ borderColor: `${project.glowColor.replace("0.3","0.4")}`, color: project.glowColor.replace("0.3","1") }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="modal__links">
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="modal__link modal__link--github">
                  <FaGithub size={16} /> GitHub
                </a>
              )}
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noopener noreferrer"
                  className="modal__link modal__link--demo"
                  style={{ background: project.gradient }}>
                  <ExternalLink size={16} /> Live Demo
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// ---- Main Component ----
const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [showAll, setShowAll] = useState(false);
  const [modalProject, setModalProject] = useState(null);

  const featured = projectsData.filter((p) => p.featured);
  const others = projectsData.filter((p) => !p.featured);
  const displayedOthers = showAll ? others : [];

  return (
    <section className="projects section-wrapper" id="projects" ref={ref}>
      <div className="container">
        {/* Header */}
        <motion.div
          className="projects__header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-badge"><Star size={12} /> Projects</span>
          <h2 className="section-title">Featured AI Projects</h2>
          <p className="section-subtitle">
            Practical AI and full-stack projects built for real-world use cases.
          </p>
        </motion.div>

        {/* Featured Cards */}
        <div className="projects__grid">
          {featured.map((project, index) => {
            const Icon = iconMap[project.icon] || FolderOpen;
            const previewImg = project.image ? imageMap[project.image] : null;
            return (
              <motion.div
                key={project.id}
                className="projects__card glass-card"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8, boxShadow: `0 30px 80px ${project.glowColor}` }}
              >
                {/* Band */}
                {previewImg ? (
                  <div className="projects__card-band projects__card-band--image">
                    <img src={previewImg} alt={`${project.title} preview`} className="projects__card-preview" />
                    <div className="projects__card-band-overlay" style={{ background: project.gradient }} />
                    <div className="projects__card-band-number">0{project.id}</div>
                  </div>
                ) : (
                  <div className="projects__card-band" style={{ background: project.gradient }}>
                    <div className="projects__card-band-icon"><Icon size={28} color="#0F172A" /></div>
                    <div className="projects__card-band-number">0{project.id}</div>
                  </div>
                )}

                {/* Body */}
                <div className="projects__card-body">
                  <span className="projects__subtitle">{project.subtitle}</span>
                  <h3 className="projects__title">{project.title}</h3>
                  <p className="projects__desc">{project.description}</p>

                  {/* Features */}
                  <div className="projects__features">
                    {project.features.slice(0, 5).map((f, i) => (
                      <div key={i} className="projects__feature">
                        <ChevronRight size={12} style={{ color: project.glowColor.replace("0.3","1"), flexShrink: 0 }} />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech */}
                  <div className="projects__tech">
                    {project.tech.map((t) => (
                      <span key={t} className="projects__tech-tag">{t}</span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="projects__links">
                    {/* How it works */}
                    {project.problem && (
                      <motion.button
                        className="projects__link projects__link--details"
                        style={{ borderColor: `${project.glowColor.replace("0.3","0.4")}`, color: project.glowColor.replace("0.3","1") }}
                        onClick={() => setModalProject(project)}
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                      >
                        <Star size={13} />
                        How it Works
                      </motion.button>
                    )}
                    {project.github && (
                      <motion.a
                        href={project.github} target="_blank" rel="noopener noreferrer"
                        className="projects__link projects__link--github"
                        whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                      >
                        <FaGithub size={15} /> GitHub
                      </motion.a>
                    )}
                    {project.demo ? (
                      <motion.a
                        href={project.demo} target="_blank" rel="noopener noreferrer"
                        className="projects__link projects__link--demo"
                        style={{ background: project.gradient }}
                        whileHover={{ scale: 1.04, boxShadow: `0 0 24px ${project.glowColor}` }}
                        whileTap={{ scale: 0.96 }}
                      >
                        <ExternalLink size={15} /> Live Demo
                      </motion.a>
                    ) : (
                      <span className="projects__link projects__link--wip">No Live Demo</span>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Other Projects toggle — prominent divider */}
        <motion.div
          className="projects__other-header"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="projects__other-divider">
            <div className="projects__other-divider-line" />
            <div className="projects__other-divider-content">
              <span className="projects__other-count">
                5 Featured AI Projects above · {others.length} more below
              </span>
              <button
                className="projects__toggle-btn"
                onClick={() => setShowAll((p) => !p)}
              >
                {showAll ? (
                  <>Hide Other Projects <ChevronRight size={15} className="projects__toggle-icon projects__toggle-icon--open" /></>
                ) : (
                  <>View All {others.length} Other Projects <ChevronRight size={15} className="projects__toggle-icon" /></>
                )}
              </button>
            </div>
            <div className="projects__other-divider-line" />
          </div>
        </motion.div>

        {/* Other Projects grid */}
        <AnimatePresence>
          {showAll && (
            <motion.div
              className="projects__grid projects__grid--others"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
            >
              {displayedOthers.map((project, index) => {
                const Icon = iconMap[project.icon] || FolderOpen;
                const previewImg = project.image ? imageMap[project.image] : null;
                return (
                  <motion.div
                    key={project.id}
                    className="projects__card glass-card"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    whileHover={{ y: -6, boxShadow: `0 20px 60px ${project.glowColor}` }}
                  >
                    {previewImg ? (
                      <div className="projects__card-band projects__card-band--image">
                        <img src={previewImg} alt={project.title} className="projects__card-preview" />
                        <div className="projects__card-band-overlay" style={{ background: project.gradient }} />
                        <div className="projects__card-band-number">0{project.id}</div>
                      </div>
                    ) : (
                      <div className="projects__card-band" style={{ background: project.gradient }}>
                        <div className="projects__card-band-icon"><Icon size={28} color="#0F172A" /></div>
                        <div className="projects__card-band-number">0{project.id}</div>
                      </div>
                    )}
                    <div className="projects__card-body">
                      <span className="projects__subtitle">{project.subtitle}</span>
                      <h3 className="projects__title">{project.title}</h3>
                      <p className="projects__desc">{project.description}</p>
                      <div className="projects__tech">
                        {project.tech.map((t) => <span key={t} className="projects__tech-tag">{t}</span>)}
                      </div>
                      <div className="projects__links">
                        {project.github && (
                          <motion.a href={project.github} target="_blank" rel="noopener noreferrer"
                            className="projects__link projects__link--github"
                            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                            <FaGithub size={15} /> GitHub
                          </motion.a>
                        )}
                        {project.demo ? (
                          <motion.a href={project.demo} target="_blank" rel="noopener noreferrer"
                            className="projects__link projects__link--demo"
                            style={{ background: project.gradient }}
                            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                            <ExternalLink size={15} /> Live Demo
                          </motion.a>
                        ) : (
                          <a href={project.github} target="_blank" rel="noopener noreferrer"
                            className="projects__link projects__link--github">
                            <FaGithub size={15} /> View Code
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Modal */}
      {modalProject && <ProjectModal project={modalProject} onClose={() => setModalProject(null)} />}
    </section>
  );
};

export default Projects;
