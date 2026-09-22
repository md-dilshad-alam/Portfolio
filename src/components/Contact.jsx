import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, MapPin, Download, Send, MessageCircle, CheckCircle, Globe } from "lucide-react";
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
    value: "Begusarai, Bihar, India",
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

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError(false);

    try {
      const res = await fetch("https://formspree.io/f/xjykwewo", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        }),
      });

      if (res.ok) {
        setSubmitted(true);
        setForm({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  };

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
            I'm actively seeking AI Engineer or Generative AI Engineer roles. Let's connect and build something great.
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
                Whether you have an opportunity, a project idea, or just want to chat about AI — my inbox is always open.
              </p>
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
                      scale: 1.02,
                      x: 4,
                      boxShadow: `0 8px 30px ${item.color}15`,
                      borderColor: `${item.color}30`,
                    }}
                  >
                    <div
                      className="contact__link-icon"
                      style={{ background: `${item.color}15`, border: `1px solid ${item.color}25` }}
                    >
                      <Icon size={16} style={{ color: item.color }} />
                    </div>
                    <div className="contact__link-text">
                      <span className="contact__link-label">{item.label}</span>
                      <span className="contact__link-value">{item.value}</span>
                    </div>
                  </motion.div>
                );

                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    download={item.download}
                    className="contact__link-anchor"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={item.label}>{content}</div>
                );
              })}
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            className="contact__right"
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="contact__form-card glass-card">
              <h3 className="contact__form-title">Send a Message</h3>
              <p className="contact__form-sub">I typically respond within 24 hours.</p>

              <form className="contact__form" onSubmit={handleSubmit} noValidate>
                <div className="contact__form-row">
                  <div className="contact__field">
                    <label htmlFor="name" className="contact__label">Full Name</label>
                    <input
                      id="name"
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
                    <label htmlFor="email" className="contact__label">Email Address</label>
                    <input
                      id="email"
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

                <div className="contact__field">
                  <label htmlFor="subject" className="contact__label">Subject</label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="AI Engineer Opportunity at..."
                    className="contact__input"
                    value={form.subject}
                    onChange={handleChange}
                  />
                </div>

                <div className="contact__field">
                  <label htmlFor="message" className="contact__label">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    placeholder="Hi Dilshad, I'd like to discuss..."
                    className="contact__input contact__textarea"
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <motion.button
                  type="submit"
                  className={`contact__submit ${submitted ? "contact__submit--sent" : ""} ${sending ? "contact__submit--sending" : ""}`}
                  whileHover={!submitted && !sending ? { scale: 1.02, boxShadow: "0 0 32px rgba(56,189,248,0.45)" } : {}}
                  whileTap={!submitted && !sending ? { scale: 0.98 } : {}}
                  disabled={submitted || sending}
                >
                  {submitted ? (
                    <>
                      <CheckCircle size={16} />
                      Message Sent!
                    </>
                  ) : sending ? (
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

                {error && (
                  <p className="contact__error">
                    Something went wrong. Please try again or email directly at dilshadalam0253@gmail.com
                  </p>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
