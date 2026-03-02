
import React from "react";
const Projects = () => {

    const projectData = [

       {
      title: "Weather App",
      description:
        "A real-time weather application that shows temperature, humidity and forecast using API integration.",
      tech: ["React", "API", "CSS"],
      github: "https://github.com/md-dilshad-alam/Wheather-App.git",
    },
    {
      title: "Quiz App",
      description:
        "Interactive quiz application with score tracking and dynamic questions.",
      tech: ["React", "JavaScript", "State Management"],
      github: "https://github.com/md-dilshad-alam/quiz-app.git",
    },
    {
      title: "Grocery App",
      description:
        "A grocery management app to add, delete and manage shopping items efficiently.",
      tech: ["React", "Local Storage", "CSS"],
      github: "https://github.com/md-dilshad-alam/Grocery-project.git",
    },
    {
      title: "Todo App",
      description:
        "A task management app to organize daily activities with add, edit and delete features.",
      tech: ["React", "Hooks", "Responsive Design"],
      github: "https://github.com/yourusername/weather-app",
    },

    {
      title: "Social-Media App",
      description:
        "In which we fill form for displaying a card tha contain information about user social meadia posts.",
      tech: ["React", "Local Storage", "CSS"],
      github: "https://github.com/md-dilshad-alam/social-media-app.git",
    },
    {
      title: "ount App",
      description:
        "In which we click '(+)' button for increament And '(-)'button for decreament.",
      tech: ["React", "Hooks", "Responsive Design"],
      github: "https://github.com/md-dilshad-alam/count-app.git",
    },
    ];


    return(

   <section className="projects" id="projects">
   <h1 className="projects-title">My Projects</h1>

      <div className="projects-container">
        {projectData.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="project-tech">
              {project.tech.map((tech, i) => (
                <span key={i}>{tech}</span>
              ))}
            </div>

            <a href={project.github} rel="noopener noreferrer"
                className="project-btn" target="_blank">View Code</a>
          </div>
        ))}
      </div>
   </section>
    );
}

export default Projects;