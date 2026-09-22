import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  GraduationCap, Award, Cpu, ExternalLink, ShieldCheck,
  Monitor, Trophy, Briefcase, Bot, Code2, Globe,
} from "lucide-react";
import { certificationsData } from "../data/index";
import "./Certifications.css";

const iconMap = {
  GraduationCap, Award, Cpu, ShieldCheck, Monitor,
  Trophy, Briefcase, Bot, Code2, Globe,
};

const CertCard = ({ cert, index, isInView }) => {
  const Icon = iconMap[cert.icon] || Award;
  return (
    <motion.div
      className="certs__card glass-card"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{
        scale: 1.03,
        boxShadow: `0 20px 60px ${cert.color}20`,
        borderColor: `${cert.color}35`,
        y: -4,
      }}
    >
      <div className="certs__card-accent" style={{ background: cert.color }} />

      <div className="certs__card-top">
        <div
          className="certs__icon-wrap"
          style={{ background: `${cert.color}15`, border: `1px solid ${cert.color}25` }}
        >
          <Icon size={22} style={{ color: cert.color }} />
        </div>
        <span
          className="certs__badge"
          style={{ color: cert.color, background: `${cert.color}12`, borderColor: `${cert.color}30` }}
        >
          {cert.badge}
        </span>
      </div>

      <div className="certs__content">
        <h3 className="certs__title">{cert.title}</h3>
        <p className="certs__issuer">{cert.issuer}</p>
        <span className="certs__date">{cert.date}</span>
      </div>

      <div className="certs__card-footer">
        <div className="certs__verified">
          <ShieldCheck size={13} style={{ color: cert.color }} />
          <span style={{ color: cert.color }}>Verified</span>
        </div>
        <motion.a
          href={cert.credentialFile}
          target="_blank"
          rel="noopener noreferrer"
          className="certs__view-btn"
          style={{
            color: cert.color,
            borderColor: `${cert.color}35`,
            background: `${cert.color}10`,
          }}
          whileHover={{ background: `${cert.color}20`, borderColor: `${cert.color}60`, x: 2 }}
          whileTap={{ scale: 0.96 }}
        >
          View Certificate
          <ExternalLink size={12} />
        </motion.a>
      </div>
    </motion.div>
  );
};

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
            Internship certificates, online courses, and recognitions — click any card to view the certificate.
          </p>
        </motion.div>

        {/* All certs in one grid */}
        <div className="certs__grid">
          {certificationsData.map((cert, index) => (
            <CertCard key={cert.id} cert={cert} index={index} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
