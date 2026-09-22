import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Rocket, Briefcase } from "lucide-react";
import { careerGoalData, personalInfo } from "../data/index";
import "./CareerGoal.css";

const CareerGoal = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="career-goal section-wrapper" id="career-goal" ref={ref}>
      <div className="container">
        <div className="cg__inner">
          {/* Left — Text */}
          <motion.div
            className="cg__left"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="section-badge"><Rocket size={12} /> Career Goal</span>
            <h2 className="section-title cg__title">
              Currently Looking For
            </h2>
            <p className="cg__desc">{careerGoalData.description}</p>
            <p className="cg__desc cg__desc--detail">{careerGoalData.detail}</p>

            <motion.a
              href="#contact"
              className="btn-primary cg__cta"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              whileHover={{ scale: 1.04, boxShadow: "0 0 32px rgba(56,189,248,0.45)" }}
              whileTap={{ scale: 0.97 }}
            >
              <Briefcase size={16} />
              Get In Touch
            </motion.a>
          </motion.div>

          {/* Right — Roles */}
          <motion.div
            className="cg__right"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="cg__roles-label">
              <Briefcase size={15} />
              Target Roles
            </div>
            <div className="cg__roles">
              {careerGoalData.roles.map((role, i) => (
                <motion.div
                  key={role}
                  className="cg__role-card glass-card"
                  initial={{ opacity: 0, x: 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{
                    scale: 1.03,
                    x: 6,
                    borderColor: "var(--border-subtle)",
                    background: "var(--accent-glow-soft)",
                  }}
                >
                  <div className="cg__role-dot" />
                  <span className="cg__role-text">{role}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background accent */}
      <div className="cg__bg-orb" aria-hidden="true" />
    </section>
  );
};

export default CareerGoal;
