const Experience = ( {title, description, tools} ) => {
  return (
  <div className="experience-card">
    <h3>{title}</h3>
    <p>{description}</p>

    <div className="tech-stack">
        <h2>Tech Tools:</h2>

        <div className="tech-tags">
            {tools.map((tool, index) => (
             <span key={index}>{tool}</span>

            ))}
        </div>
    </div>
  </div>
  );
};

export default Experience;