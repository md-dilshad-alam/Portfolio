import { motion } from "framer-motion";
import { MapPin, Heart, Zap, Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { personalInfo } from "../data/index";
import resume from "../assets/public/resume.pdf";
import "./Footer.css";

const aboutLinks = [
  { label: "Skills",          href: "#skills"       },
  { label: "Projects",        href: "#projects"     },
  { label: "Experience",      href: "#experience"   },
  { label: "Education",       href: "#education"    },
  { label: "Certifications",  href: "#certifications" },
  { label: "What I Build",    href: "#what-i-build" },
  { label: "Career Goal",     href: "#career-goal"  },
  { label: "Contact",         href: "#contact"      },
];

const quickLinks = [
  { label: "Home",     href: "#hero"     },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Resume",   href: resume, download: true },
  { label: "GitHub",   href: personalInfo.github, external: true },
  { label: "LinkedIn", href: personalInfo.linkedin, external: true },
];

const contactInfo = [
  { label: "Email",     href: `mailto:${personalInfo.email}`,  value: personalInfo.email   },
  { label: "LinkedIn",  href: personalInfo.linkedin,            value: "md-dilshad-alam01"  },
  { label: "GitHub",    href: personalInfo.github,              value: "md-dilshad-alam"    },
  { label: "Portfolio", href: personalInfo.portfolio,           value: "dilshad-ai-portfolio.netlify.app" },
];

const socials = [
  { icon: FaGithub,   href: personalInfo.github,   label: "GitHub"   },
  { icon: FaLinkedin, href: personalInfo.linkedin,  label: "LinkedIn" },
  { icon: FaXTwitter, href: "#",                    label: "X"        },
  { icon: FaYoutube,  href: "#",                    label: "YouTube"  },
];

const scrollTo = (href) => {
  const id = href.replace("#", "");
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const Footer = () => {

  return (
    <footer className="footer">
      {/* Top gradient line */}
      <div className="footer__top-border" aria-hidden="true" />

      <div className="footer__container">
        <div className="footer__grid">

          {/* Col 1 — Brand */}
          <div className="footer__brand">
            <a
              href="#hero"
              className="footer__logo"
              onClick={(e) => { e.preventDefault(); scrollTo("#hero"); }}
            >
              <div className="footer__logo-icon">
                <Zap size={14} />
              </div>
              <div className="footer__logo-name">
                <span className="footer__logo-first">Md Dilshad</span>
                <span className="footer__logo-last">Alam</span>
              </div>
            </a>

            <p className="footer__subtitle">
              AI Engineer | Generative AI | RAG | LLM | Python | FastAPI
            </p>

            <div className="footer__location">
              <MapPin size={13} />
              <span>{personalInfo.location}</span>
            </div>

            <p className="footer__desc">
              Building intelligent solutions with AI, from search to real-world applications.
            </p>

            {/* Social icons */}
            <div className="footer__socials">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  className="footer__social"
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  whileHover={{ scale: 1.12, y: -2 }}
                  whileTap={{ scale: 0.92 }}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Col 2 — About */}
          <div className="footer__col">
            <h4 className="footer__col-title">About</h4>
            <nav className="footer__col-links">
              {aboutLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="footer__link"
                  onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Col 3 — Quick Links */}
          <div className="footer__col">
            <h4 className="footer__col-title">Quick Links</h4>
            <nav className="footer__col-links">
              {quickLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="footer__link"
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  download={link.download || undefined}
                  onClick={!link.external && !link.download ? (e) => { e.preventDefault(); scrollTo(link.href); } : undefined}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Col 4 — Contact Info */}
          <div className="footer__col">
            <h4 className="footer__col-title">Contact</h4>
            <nav className="footer__col-links">
              {contactInfo.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="footer__link"
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  <span className="footer__link-label-small">{item.label}</span>
                  <span className="footer__link-value-small">{item.value}</span>
                </a>
              ))}
            </nav>
          </div>

          {/* Col 5 — Connect */}
          <div className="footer__col footer__col--subscribe">
            <h4 className="footer__col-title">Stay Connected</h4>
            <p className="footer__subscribe-desc">
              Open to AI Engineer, Generative AI, and Python backend roles. Let's connect and build something great.
            </p>
            <a
              href={`mailto:${personalInfo.email}`}
              className="footer__cta-btn"
            >
              <Mail size={15} />
              Send an Email
            </a>
            {/* Social row */}
            <div className="footer__socials footer__socials--bottom">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  className="footer__social"
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  whileHover={{ scale: 1.12, y: -2 }}
                  whileTap={{ scale: 0.92 }}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <p className="footer__copy">
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
          <p className="footer__credit">
            Built with <Heart size={12} className="footer__heart" /> using React + Vite
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
