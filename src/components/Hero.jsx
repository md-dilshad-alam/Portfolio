import { IoLogoLinkedin } from "react-icons/io5";
import { FaGithub } from "react-icons/fa";
import myPhoto from "../assets/public/myPhoto.jpeg";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <img 
        src={myPhoto} 
        alt="Md Dilshad Alam" 
        className="image-photo"
      />

      <h1>Md Dilshad Alam</h1>
      <p>Frontend Developer</p>

      <div className="media-id">
        <a
          href="https://linkedin.com/in/md-dilshad-alam01"
          target="_blank"
          rel="noopener noreferrer"
        >
          <IoLogoLinkedin size={28} />
        </a>

        <a
          href="https://github.com/md-dilshad-alam"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub size={28} />
        </a>
      </div>
    </section>
  );
};

export default Hero;