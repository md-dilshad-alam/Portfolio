
import { IoLogoLinkedin } from "react-icons/io5";
import { FaGithub } from "react-icons/fa";
import Photo from "../assets/public/photo.jpeg"
const Hero = () => {
   return(
    <div className="hero">
      <img src={Photo} alt="image-photo" className="image-photo"/>
      <h1>Md Dilshad Alam</h1>
      <p>Frontend Dveloper</p>
     <div className="media-id">
      <a href="https://linkedin.com/in/md-dilshad-alam01"><IoLogoLinkedin /></a>
      <a href="https://github.com/md-dilshad-alam"><FaGithub /></a>
     </div>
    </div>
   );
}

export default Hero;