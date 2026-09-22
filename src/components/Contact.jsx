import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Mail, MapPin, Download, Send, MessageCircle,
  CheckCircle, XCircle, Globe, Briefcase,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { personalInfo } from "../data/index";
import resume from "../assets/public/resume.pdf";
import "./Contact.css";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "dilshadalam0253@gmail.com",
    href: "mailto:dilshadalam0253@gmail.com",
    color: "#38BDF8",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/md-dilshad-alam01",
    href: "https://linkedin.com/in/md-dilshad-alam01",
    color: "#818CF8",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "github.com/md-dilshad-alam",
    href: "https://github.com/md-dilshad-alam",
    color: "#F472B6",
  },
  {
    icon: Globe,
    label: "Portfolio",
    value: "dilshad-ai-portfolio.netlify.app",
    href: "https://dilshad-ai-portfolio.netlify.app",
    color: "#34D399",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Bihar, India · Open to Relocate",
    href: null,
    color: "#FBBF24",
  },
  {
    icon: Download,
    label: "Resume",
    value: "Download CV",
    href: resume,
    download: true,
    color: "#A78BFA",
  },
];

const FORMSPREE = "https://formspree.io/f/xjykwewo";
const EMPTY_FORM = { name: "", email: "", company: "", subject: "", message: "" };

// Reusable form hook
function useContactForm() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null); // null | "success" | "error"

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);
    try {
      const res = await fetch(FORMSPREE, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");
        setForm(EMPTY_FORM);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setSending(false);
    }
  };

  const reset = () => setStatus(null);

  return { form, sending, status, handleChange, handleSubmit, reset };
}

// ---- The form card (reused in section and modal) ----
export const ContactFormCard = ({ onClose }) => {
  const { form, sending, status, handleChange, handleSubmit, reset } = useContactForm();

  return (
    <div className="contact__form-card glass-card">
      <div className="contact__form-header">
        <div>
          <h3 className="contact__form-title">Send a Message</h3>
          <p className="contact__form-sub">I typically respond within 24 hours.</p>
        </div>
        {onClose && (
          <button className="contact__form-close" onClick={onClose} aria-label="Close">
            <XCircle size={20} />
          </button>
        )}
      </div>

      {/* Success state */}
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            className="contact__result contact__result--success"
            key="success"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="contact__result-icon contact__result-icon--success">
              <CheckCircle size={32} />
            </div>
            <h4 className="contact__result-title">Message sent successfully!</h4>
            <p className="contact__result-desc">
              Thank you for reaching out. I'll get back to you within 24 hours.
            </p>
            <button className="contact__result-btn" onClick={reset}>
              Send another message
            </button>
          </motion.div>
        ) : status === "error" ? (
          <motion.div
            className="contact__result contact__result--error"
            key="error"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="contact__result-icon contact__result-icon--error">
              <XCircle size={32} />
            </div>
            <h4 className="contact__result-title">Unable to send message.</h4>
            <p className="contact__result-desc">
              Please try again or contact me directly at{" "}
              <a href="mailto:dilshadalam0253@gmail.com" className="contact__result-link">
                dilshadalam0253@gmail.com
              </a>
            </p>
            <button className="contact__result-btn contact__result-btn--error" onClick={reset}>
              Try again
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            className="contact__form"
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Row 1: Full Name + Work Email */}
            <div className="contact__form-row">
              <div className="contact__field">
                <label htmlFor="cf-name" className="contact__label">
                  Full Name <span className="contact__required">*</span>
                </label>
                <input
                  id="cf-name"
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  className="contact__input"
                  value={form.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                />
              </div>
              <div className="contact__field">
                <label htmlFor="cf-email" className="contact__label">
                  Work Email <span className="contact__required">*</span>
                </label>
                <input
                  id="cf-email"
                  name="email"
                  type="email"
                  placeholder="john@company.com"
                  className="contact__input"
                  value={form.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Row 2: Company */}
            <div className="contact__field">
              <label htmlFor="cf-company" className="contact__label">
                Company
              </label>
              <input
                id="cf-company"
                name="company"
                type="text"
                placeholder="Company Name"
                className="contact__input"
                value={form.company}
                onChange={handleChange}
                autoComplete="organization"
              />
            </div>

            {/* Row 3: Subject */}
            <div className="contact__field">
              <label htmlFor="cf-subject" className="contact__label">
                Subject <span className="contact__required">*</span>
              </label>
              <input
                id="cf-subject"
                name="subject"
                type="text"
                placeholder="AI Engineer Opportunity"
                className="contact__input"
                value={form.subject}
                onChange={handleChange}
                required
              />
            </div>

            {/* Row 4: Message */}
            <div className="contact__field">
              <label htmlFor="cf-message" className="contact__label">
                Message <span className="contact__required">*</span>
              </label>
              <textarea
                id="cf-message"
                name="message"
                rows={5}
                placeholder="Tell me about the opportunity..."
                className="contact__input contact__textarea"
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              className={`contact__submit ${sending ? "contact__submit--sending" : ""}`}
              whileHover={!sending ? { scale: 1.02, boxShadow: "0 0 32px rgba(56,189,248,0.45)" } : {}}
              whileTap={!sending ? { scale: 0.98 } : {}}
              disabled={sending}
            >
              {sending ? (
                <>
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    style={{ display: "inline-flex" }}
                  >
                    <Send size={16} />
                  </motion.span>
                  Sending...
                </>
              ) : (
                <>
                  <Send size={16} />
                  Send Message
                </>
              )}
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};

// ---- Hire Me Modal ----
export const HireMeModal = ({ onClose }) => (
  <AnimatePresence>
    <motion.div
      className="hire-modal__overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="hire-modal__box"
        initial={{ opacity: 0, y: 50, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.97 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <ContactFormCard onClose={onClose} />
      </motion.div>
    </motion.div>
  </AnimatePresence>
);

// ---- Main Contact Section ----
const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="contact section-wrapper" id="contact" ref={ref}>
      <div className="container">
        {/* Header */}
        <motion.div
          className="contact__header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-badge"><MessageCircle size={12} /> Contact</span>
          <h2 className="section-title">Let's Connect</h2>
          <p className="section-subtitle">
            I'm actively looking for opportunities in AI Engineering, Generative AI, LLM Applications, RAG, AI Agents, and Python Backend Development.
          </p>
        </motion.div>

        <div className="contact__grid">
          {/* Left — Info */}
          <motion.div
            className="contact__left"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="contact__intro">
              <h3 className="contact__intro-title">Get in Touch</h3>
              <p className="contact__intro-text">
                If you're hiring, working on an AI project, or would like to discuss a technology opportunity, feel free to reach out.
              </p>
            </div>

            {/* Availability block */}
            <div className="contact__availability glass-card">
              <div className="contact__avail-header">
                <div className="contact__avail-dot" />
                <span className="contact__avail-title">Available for Opportunities</span>
              </div>
              <div className="contact__avail-items">
                <div className="contact__avail-item">
                  <span className="contact__avail-label">Location</span>
                  <span className="contact__avail-value">Bihar, India</span>
                </div>
                <div className="contact__avail-item">
                  <span className="contact__avail-label">Open to Relocate</span>
                  <span className="contact__avail-value contact__avail-value--yes">Yes</span>
                </div>
                <div className="contact__avail-item">
                  <span className="contact__avail-label">Availability</span>
                  <span className="contact__avail-value">Immediate / Short Notice</span>
                </div>
                <div className="contact__avail-item">
                  <span className="contact__avail-label">Response Time</span>
                  <span className="contact__avail-value">Within 24 hours</span>
                </div>
              </div>
            </div>

            <div className="contact__links">
              {contactLinks.map((item, i) => {
                const Icon = item.icon;
                const content = (
                  <motion.div
                    className="contact__link-card glass-card"
                    key={item.label}
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.55, delay: 0.2 + i * 0.07 }}
                    whileHover={{
                      scale: 1.02, x: 4,
                      boxShadow: `0 8px 30px ${item.color}15`,
                      borderColor: `${item.color}30`,
                    }}
                  >
                    <div className="contact__link-icon"
                      style={{ background: `${item.color}15`, border: `1px solid ${item.color}25` }}>
                      <Icon size={16} style={{ color: item.color }} />
                    </div>
                    <div className="contact__link-text">
                      <span className="contact__link-label">{item.label}</span>
                      <span className="contact__link-value">{item.value}</span>
                    </div>
                  </motion.div>
                );

                return item.href ? (
                  <a key={item.label} href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    download={item.download}
                    className="contact__link-anchor">
                    {content}
                  </a>
                ) : (
                  <div key={item.label}>{content}</div>
                );
              })}
            </div>

            {/* Hire Me CTA on left panel */}
            <motion.a
              href="#contact"
              className="contact__hire-cta"
              onClick={(e) => { e.preventDefault(); document.getElementById("cf-name")?.focus(); }}
              whileHover={{ scale: 1.03, boxShadow: "0 0 28px rgba(56,189,248,0.35)" }}
              whileTap={{ scale: 0.97 }}
            >
              <Briefcase size={16} />
              Hire Me — Send a Message
            </motion.a>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            className="contact__right"
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <ContactFormCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
