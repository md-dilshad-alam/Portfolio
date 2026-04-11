import { FaGithub, FaLinkedin, FaArrowUp, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        <h2 className="footer-logo">Md Dilshad Alam</h2>
        <p className="footer-text">
          Frontend Developer specializing in React & Modern Web Technologies.
        </p>

        <div className="footer-social">
          <a 
            href="https://linkedin.com/in/md-dilshad-alam01" 
            target="_blank" 
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>

          <a 
            href="https://github.com/md-dilshad-alam" 
            target="_blank" 
            rel="noreferrer"
          >
            <FaGithub />
          </a>

          <a href="mailto:dilshadalam0253@gmail.com">
            <FaEnvelope />
          </a>
        </div>

        <p className="footer-copy">
          © {new Date().getFullYear()} Md Dilshad Alam. Built with React.
        </p>

        <a href="#top" className="scroll-top">
          <FaArrowUp />
        </a>

      </div>
    </footer>
  );
};

export default Footer;