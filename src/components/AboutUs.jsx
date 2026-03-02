

//  import React from "react";
import photo from "../assets/public/photo.jpeg";
import resume from "../assets/public/resume.pdf";

const AboutUs = () => {



  return (
    <section className="about" id="about">
      <div className="about-container">

        <div className="about-image">
          <img src={photo} alt="Profile" />
        </div>

        <div className="about-content">
          <h1>About Me</h1>
          <p>
            Hi 👋 I'm  Md Dilshad Alam , a passionate React Developer who loves building modern,
            responsive and user-friendly web applications.
          </p>

          <p>
            I specialize in creating clean UI designs, smooth animations,
            and scalable frontend architecture using React and modern tools.
          </p>

          <a href={resume} download="My_Resume.pdf">
  <button className="about-btn">Download CV</button>
</a>
        </div>

      </div>
    </section>
  );
};

export default AboutUs;