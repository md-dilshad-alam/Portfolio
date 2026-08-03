import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Code2, Monitor, Server, Brain, Database, Wrench, Layers,
} from "lucide-react";
import { skillsData } from "../data/index";
import "./Skills.css";

const iconMap = { Code2, Monitor, Server, Brain, Database, Wrench, Layers };

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const tagVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.35, delay: i * 0.04, ease: "easeOut" },
  }),
};

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="skills section-wrapper" id="skills" ref={ref}>
      <div className="container">
        {/* Header */}
        <motion.div
          className="skills__header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-badge"><Code2 size={12} /> Skills & Tech</span>
          <h2 className="section-title">My Tech Arsenal</h2>
          <p className="section-subtitle">
            A curated set of tools and technologies I use to build intelligent, scalable, production-ready applications.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          className="skills__grid"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {skillsData.map((category) => {
            const Icon = iconMap[category.icon] || Code2;
            return (
              <motion.div
                key={category.category}
                className="skills__card glass-card"
                variants={cardVariants}
                whileHover={{
                  scale: 1.03,
                  boxShadow: `0 0 40px ${category.color}22`,
                  borderColor: `${category.color}33`,
                }}
              >
                {/* Card Header */}
                <div className="skills__card-header">
                  <div
                    className="skills__card-icon"
                    style={{ background: `${category.color}18`, border: `1px solid ${category.color}30` }}
                  >
                    <Icon size={18} style={{ color: category.color }} />
                  </div>
                  <h3 className="skills__card-title" style={{ color: category.color }}>
                    {category.category}
                  </h3>
                </div>

                {/* Tags */}
                <div className="skills__tags">
                  {category.skills.map((skill, i) => (
                    <motion.span
                      key={skill}
                      className="skills__tag"
                      custom={i}
                      variants={tagVariants}
                      style={{
                        "--tag-color": category.color,
                      }}
                      whileHover={{ scale: 1.08 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
