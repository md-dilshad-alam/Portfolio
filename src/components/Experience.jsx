import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, MapPin, Calendar, ChevronRight } from "lucide-react";
import { experienceData } from "../data/index";
import "./Experience.css";

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="experience section-wrapper" id="experience" ref={ref}>
      <div className="container">
        {/* Header */}
        <motion.div
          className="experience__header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-badge"><Briefcase size={12} /> Experience</span>
          <h2 className="section-title">Work History</h2>
          <p className="section-subtitle">
            Hands-on experience building AI systems and full-stack applications in real-world production environments.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="experience__timeline">
          {experienceData.map((exp, index) => (
            <motion.div
              key={exp.id}
              className="experience__item"
              initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.75, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Timeline node */}
              <div className="experience__node">
                <motion.div
                  className="experience__node-dot"
                  style={{ background: exp.color, boxShadow: `0 0 16px ${exp.color}60` }}
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: index * 0.5 }}
                />
                {index < experienceData.length - 1 && (
                  <div className="experience__node-line" />
                )}
              </div>

              {/* Card */}
              <motion.div
                className="experience__card glass-card"
                whileHover={{
                  scale: 1.02,
                  boxShadow: `0 20px 60px ${exp.color}18`,
                  borderColor: `${exp.color}30`,
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Card top */}
                <div className="experience__card-top">
                  <div className="experience__card-left">
                    <div
                      className="experience__type-badge"
                      style={{ color: exp.color, background: `${exp.color}12`, borderColor: `${exp.color}25` }}
                    >
                      {exp.type}
                    </div>
                    <h3 className="experience__role" style={{ color: exp.color }}>
                      {exp.role}
                    </h3>
                    <div className="experience__company-row">
                      <Briefcase size={13} />
                      <span className="experience__company">{exp.company}</span>
                    </div>
                  </div>

                  <div className="experience__card-right">
                    <div className="experience__meta-item">
                      <MapPin size={12} />
                      <span>{exp.location}</span>
                    </div>
                    <div className="experience__meta-item">
                      <Calendar size={12} />
                      <span>{exp.period}</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="experience__desc">{exp.description}</p>

                {/* Achievements */}
                <div className="experience__achievements">
                  {exp.achievements.map((a, i) => (
                    <div key={i} className="experience__achievement">
                      <ChevronRight size={13} style={{ color: exp.color, flexShrink: 0 }} />
                      <span>{a}</span>
                    </div>
                  ))}
                </div>

                {/* Tech */}
                <div className="experience__tech">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="experience__tech-tag"
                      style={{
                        color: exp.color,
                        background: `${exp.color}10`,
                        borderColor: `${exp.color}25`,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
