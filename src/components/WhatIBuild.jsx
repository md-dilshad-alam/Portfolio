import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Bot, BookOpen, Brain, Zap, Monitor, Layers } from "lucide-react";
import { whatIBuildData } from "../data/index";
import "./WhatIBuild.css";

const iconMap = { Bot, BookOpen, Brain, Zap, Monitor, Layers };

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const WhatIBuild = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="what-i-build section-wrapper" id="what-i-build" ref={ref}>
      <div className="container">
        {/* Header */}
        <motion.div
          className="wib__header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-badge"><Layers size={12} /> Expertise</span>
          <h2 className="section-title">What I Build</h2>
          <p className="section-subtitle">
            Areas where I apply my skills to deliver practical, real-world solutions.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          className="wib__grid"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {whatIBuildData.map((item) => {
            const Icon = iconMap[item.icon] || Bot;
            return (
              <motion.div
                key={item.id}
                className="wib__card glass-card"
                variants={cardVariants}
                whileHover={{
                  scale: 1.04,
                  boxShadow: `0 0 40px ${item.color}22`,
                  borderColor: `${item.color}33`,
                  y: -6,
                }}
              >
                <div
                  className="wib__icon-wrap"
                  style={{ background: `${item.color}15`, border: `1px solid ${item.color}28` }}
                >
                  <Icon size={26} style={{ color: item.color }} />
                </div>
                <h3 className="wib__title" style={{ color: item.color }}>
                  {item.title}
                </h3>
                <p className="wib__desc">{item.description}</p>

                {/* Bottom accent line */}
                <div
                  className="wib__card-line"
                  style={{ background: `linear-gradient(90deg, ${item.color}, transparent)` }}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default WhatIBuild;
