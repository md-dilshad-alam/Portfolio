import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import "./LoadingScreen.css";

const LoadingScreen = () => {
  return (
    <motion.div
      className="loading"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Background */}
      <div className="loading__bg-orb loading__bg-orb--1" />
      <div className="loading__bg-orb loading__bg-orb--2" />

      <div className="loading__content">
        {/* Logo */}
        <motion.div
          className="loading__logo"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="loading__logo-icon">
            <Zap size={24} />
          </div>
        </motion.div>

        {/* Name */}
        <motion.div
          className="loading__name"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          Md Dilshad Alam
        </motion.div>

        <motion.div
          className="loading__title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          AI Engineer
        </motion.div>

        {/* Progress bar */}
        <motion.div
          className="loading__bar-wrap"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.4, delay: 0.5 }}
        >
          <motion.div
            className="loading__bar"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.2, delay: 0.6, ease: "easeInOut" }}
          />
        </motion.div>

        {/* Dots */}
        <motion.div
          className="loading__dots"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="loading__dot"
              animate={{ scale: [1, 1.4, 1], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
