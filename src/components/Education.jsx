import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, MapPin, BookOpen, Calendar } from "lucide-react";
import { educationData } from "../data/index";
import "./Education.css";

const iconMap = { GraduationCap, BookOpen };

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="education section-wrapper" id="education" ref={ref}>
      <div className="container">
        {/* Header */}
        <motion.div
          className="education__header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-badge"><GraduationCap size={12} /> Education</span>
          <h2 className="section-title">Academic Background</h2>
          <p className="section-subtitle">
            My educational journey that built the foundation for AI engineering and software development.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="education__list">
          {educationData.map((edu, index) => {
            const Icon = iconMap[edu.icon] || GraduationCap;
            return (
              <motion.div
                key={edu.id}
                className="education__card glass-card"
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.65, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: `0 20px 60px ${edu.color}18`,
                  borderColor: `${edu.color}30`,
                }}
              >
                {/* Left accent bar */}
                <div
                  className="education__card-bar"
                  style={{ background: edu.color }}
                />

                {/* Icon */}
                <div
                  className="education__icon-wrap"
                  style={{ background: `${edu.color}15`, border: `1px solid ${edu.color}25` }}
                >
                  <Icon size={22} style={{ color: edu.color }} />
                </div>

                {/* Content */}
                <div className="education__content">
                  <div className="education__top-row">
                    <div>
                      <h3 className="education__degree" style={{ color: edu.color }}>
                        {edu.degree}
                      </h3>
                      <p className="education__institution">{edu.institution}</p>
                    </div>
                    <span
                      className="education__badge"
                      style={{ color: edu.color, background: `${edu.color}12`, borderColor: `${edu.color}25` }}
                    >
                      {edu.badge}
                    </span>
                  </div>

                  <div className="education__meta">
                    <div className="education__meta-item">
                      <Calendar size={13} />
                      <span>{edu.year}</span>
                    </div>
                    <div className="education__meta-item">
                      <MapPin size={13} />
                      <span>{edu.location}</span>
                    </div>
                    <div
                      className="education__grade"
                      style={{ color: edu.color, background: `${edu.color}12`, borderColor: `${edu.color}25` }}
                    >
                      {edu.grade}
                    </div>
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

export default Education;
