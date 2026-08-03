import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Bot, DatabaseZap, LayoutDashboard, FolderOpen, Star } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projectsData } from "../data/index";
import "./Projects.css";

const iconMap = { Bot, DatabaseZap, LayoutDashboard, FolderOpen };

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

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
          <h2 className="section-title">Featured Work</h2>
          <p className="section-subtitle">
            Production-ready AI and full-stack projects built to solve real problems.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="projects__grid">
          {projectsData.map((project, index) => {
            const Icon = iconMap[project.icon] || FolderOpen;
            return (
              <motion.div
                key={project.id}
                className="projects__card glass-card"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{
                  y: -8,
                  boxShadow: `0 30px 80px ${project.glowColor}`,
                }}
              >
                {/* Card top band */}
                <div
                  className="projects__card-band"
                  style={{ background: project.gradient }}
                >
                  <div className="projects__card-band-icon">
                    <Icon size={28} color="#0F172A" />
                  </div>
                  <div className="projects__card-band-number">
                    0{project.id}
                  </div>
                </div>

                {/* Body */}
                <div className="projects__card-body">
                  <div className="projects__card-meta">
                    <span className="projects__subtitle">{project.subtitle}</span>
                  </div>

                  <h3 className="projects__title">{project.title}</h3>

                  <p className="projects__desc">{project.description}</p>

                  {/* Features */}
                  <div className="projects__features">
                    {project.features.map((f, i) => (
                      <div key={i} className="projects__feature">
                        <div
                          className="projects__feature-dot"
                          style={{ boxShadow: `0 0 8px ${project.glowColor}` }}
                        />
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
                    {project.github && (
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="projects__link projects__link--github"
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                      >
                      <FaGithub size={15} />
                        View Code
                      </motion.a>
                    )}
                    {project.demo ? (
                      <motion.a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="projects__link projects__link--demo"
                        style={{ background: project.gradient }}
                        whileHover={{ scale: 1.04, boxShadow: `0 0 24px ${project.glowColor}` }}
                        whileTap={{ scale: 0.96 }}
                      >
                        <ExternalLink size={15} />
                        Live Demo
                      </motion.a>
                    ) : (
                      <span className="projects__link projects__link--wip">
                        In Progress
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
