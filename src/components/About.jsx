import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, GraduationCap, Target, CheckCircle2, User } from "lucide-react";
import { aboutData, personalInfo } from "../data/index";
import photo from "../assets/public/photo.jpeg";
import resume from "../assets/public/resume.pdf";
import "./About.css";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="about section-wrapper" id="about" ref={ref}>
      <div className="container">
        <div className="about__inner">
          {/* Left — Image + Stats */}
          <motion.div
            className="about__left"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="about__image-container">
              <div className="about__image-glow" />
              <img src={photo} alt="Md Dilshad Alam" className="about__image" loading="lazy" />
              <div className="about__image-badge">
                <User size={14} />
                AI Engineer
              </div>
            </div>

            {/* Stats */}
            <div className="about__stats">
              {aboutData.stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="about__stat-card glass-card"
                  custom={i * 0.1 + 0.3}
                  variants={fadeUp}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  whileHover={{ scale: 1.04, boxShadow: "0 0 30px rgba(56,189,248,0.15)" }}
                >
                  <span className="about__stat-value gradient-text">{stat.value}</span>
                  <span className="about__stat-label">{stat.label}</span>
                  <span className="about__stat-desc">{stat.description}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — Content */}
          <div className="about__right">
            <motion.div custom={0} variants={fadeUp} initial="hidden" animate={isInView ? "visible" : "hidden"}>
              <span className="section-badge"><User size={12} /> About Me</span>
            </motion.div>

            <motion.h2
              className="section-title about__title"
              custom={0.1}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              AI Engineer &amp; BCA Graduate
            </motion.h2>

            <motion.p
              className="about__intro"
              custom={0.2}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              {aboutData.intro}
            </motion.p>

            {/* Bio paragraphs */}
            {aboutData.bio.split("\n\n").map((para, i) => (
              <motion.p
                key={i}
                className="about__bio"
                custom={0.3 + i * 0.05}
                variants={fadeUp}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
              >
                {para}
              </motion.p>
            ))}

            {/* Highlights */}
            <motion.div
              className="about__highlights"
              custom={0.45}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              {aboutData.highlights.map((h, i) => (
                <div key={i} className="about__highlight-item">
                  <CheckCircle2 size={15} className="about__highlight-icon" />
                  <span>{h}</span>
                </div>
              ))}
            </motion.div>

            {/* Education */}
            <motion.div
              className="about__education"
              custom={0.55}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              <div className="about__section-label">
                <GraduationCap size={16} />
                Education
              </div>
              {aboutData.education.map((edu, i) => (
                <div key={i} className="about__edu-card glass-card">
                  <div className="about__edu-header">
                    <div>
                      <h4 className="about__edu-degree">{edu.degree}</h4>
                      <p className="about__edu-institution">{edu.institution}</p>
                    </div>
                    <div className="about__edu-meta">
                      <span className="about__edu-year">{edu.year}</span>
                      <span className="about__edu-grade">{edu.grade}</span>
                    </div>
                  </div>
                  <div className="about__edu-location">
                    <MapPin size={12} />
                    {edu.location}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div
              className="about__actions"
              custom={0.65}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              <motion.a
                href={resume}
                download
                className="btn-primary"
                whileHover={{ scale: 1.04, boxShadow: "0 0 28px rgba(56,189,248,0.4)" }}
                whileTap={{ scale: 0.97 }}
              >
                Download Resume
              </motion.a>
              <motion.a
                href={`mailto:${personalInfo.email}`}
                className="btn-secondary"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                Get In Touch
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
