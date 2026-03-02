
import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";
const Footer = () => {

    return(

         <footer className="footer">
      <div className="footer-container">
        
        <h2 className="footer-logo">Md Dilshad Alam</h2>
        <p className="footer-text">
          Frontend Developer | React Enthusiast
        </p>

        <div className="footer-social">
          <a href="https://linkedin.com/in/md-dilshad-alam01" target="_blank" rel="noreferrer">
            <FaLinkedin />
          </a>
          <a href="https://github.com/md-dilshad-alam" target="_blank" rel="noreferrer">
            <FaGithub />
          </a>
        </div>

        <p className="footer-copy">
          © {new Date().getFullYear()} Md Dilshad Alam. All rights reserved.
        </p>

        <a href="#top" className="scroll-top">
          <FaArrowUp />
        </a>

      </div>
    </footer>
    );

}
export default Footer;