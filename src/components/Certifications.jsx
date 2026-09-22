import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  GraduationCap, Award, Cloud, Cpu, ExternalLink, ShieldCheck, Monitor, Trophy,
} from "lucide-react";
import { certificationsData } from "../data/index";
import "./Certifications.css";

const iconMap = { GraduationCap, Award, Cloud, Cpu, ShieldCheck, Monitor, Trophy };

const Certifications = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="certs section-wrapper" id="certifications" ref={ref}>
      <div className="container">
        {/* Header */}
        <motion.div
          className="certs__header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-badge"><Award size={12} /> Certifications</span>
          <h2 className="section-title">Certifications &amp; Achievements</h2>
          <p className="section-subtitle">
            Industry certifications, online courses, and recognitions that demonstrate continuous learning.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="certs__grid">
          {certificationsData.map((cert, index) => {
            const Icon = iconMap[cert.icon] || Award;
            return (
              <motion.div
                key={cert.id}
                className="certs__card glass-card"
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{
                  scale: 1.03,
                  boxShadow: `0 20px 60px ${cert.color}20`,
                  borderColor: `${cert.color}30`,
                }}
              >
                {/* Top row */}
                <div className="certs__card-top">
                  <div
                    className="certs__icon-wrap"
                    style={{ background: `${cert.color}15`, border: `1px solid ${cert.color}25` }}
                  >
                    <Icon size={22} style={{ color: cert.color }} />
                  </div>
                  <span
                    className="certs__badge"
                    style={{ color: cert.color, background: `${cert.color}12`, borderColor: `${cert.color}25` }}
                  >
                    {cert.badge}
                  </span>
                </div>

                {/* Content */}
                <div className="certs__content">
                  <h3 className="certs__title">{cert.title}</h3>
                  <p className="certs__issuer">{cert.issuer}</p>
                  <div className="certs__footer">
                    <span className="certs__date">{cert.date}</span>
                    {cert.credentialUrl && cert.credentialUrl !== "#" ? (
                      <motion.a
                        href={cert.credentialUrl}
                        className="certs__link"
                        style={{ color: cert.color }}
                        whileHover={{ x: 3 }}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View <ExternalLink size={12} />
                      </motion.a>
                    ) : null}
                  </div>
                </div>

                {/* Verified indicator */}
                <div className="certs__verified">
                  <ShieldCheck size={12} style={{ color: cert.color }} />
                  <span>Verified</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
