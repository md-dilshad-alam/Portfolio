const Projects = () => {

  const projectData = [
    {
      title: "Weather App",
      description:
        "A real-time weather application that shows temperature, humidity and forecast using API integration.",
      tech: ["React", "API", "CSS"],
      github: "https://github.com/md-dilshad-alam/Wheather-App.git",
      projectsDemo: "https://splendid-klepon-4a05c3.netlify.app",
    },
    {
      title: "Quiz App",
      description:
        "Interactive quiz application with score tracking and dynamic questions.",
      tech: ["React", "JavaScript", "State Management"],
      github: "https://github.com/md-dilshad-alam/quiz-app.git",
      projectsDemo: "https://deluxe-boba-19516f.netlify.app",
    },
    {
      title: "Grocery App",
      description:
        "A grocery management app to add, delete and manage shopping items efficiently.",
      tech: ["React", "Local Storage", "CSS"],
      github: "https://github.com/md-dilshad-alam/app-clock.git",
      projectsDemo: "https://lucky-haupia-45ca77.netlify.app",
    },
    {
      title: "Clock App",
      description:
        "A task management app to organize daily activities with add, edit and delete features.",
      tech: ["React", "Hooks", "Responsive Design"],
      github: "https://github.com/md-dilshad-alam/todo-app.git",
      projectsDemo: "https://sparkling-centaur-a0c505.netlify.app",
    },
    {
      title: "Social Media App",
      description:
        "A form-based app that displays user social media posts in card format.",
      tech: ["React", "Local Storage", "CSS"],
      github: "https://github.com/md-dilshad-alam/social-media-app.git",
      projectsDemo: "https://fantastic-sunburst-f5d046.netlify.app",
    },
    {
      title: "Count App",
      description:
        "Simple counter app with increment and decrement functionality.",
      tech: ["React", "Hooks", "Responsive Design"],
      github: "https://github.com/md-dilshad-alam/count-app.git",
      projectsDemo: "https://cosmic-banoffee-33cdd8.netlify.app",
    },
  ];

  return (
    <section className="projects" id="projects">
      <h1 className="projects-title">My Projects</h1>

      <div className="projects-container">
        {projectData.map((project) => (
          <div className="project-card" key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="project-tech">
              {project.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-btn"
            >
              View Code
            </a>
             <a
              href={project.projectsDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="project-btn"
            >
              View Demo
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;