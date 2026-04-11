import Experience from "./Experience";

const Expertise = () => {

  const experienceData = [
    {
      title: "Web Development Intern",
      description:
        "I build responsive websites using React and modern frontend tools.",
      tools: ["HTML", "CSS", "JavaScript", "React", "Git & GitHub"],
    },
    {
      title: "Software Intern",
      description:
        "I create clean and modern user interfaces with good UX principles.",
      tools: ["HTML", "CSS", "React", "JavaScript", "Bootstrap"],
    },
  ];

  return (
    <section className="container-experience" id="experience">
      <h1>Expertise</h1>

      {experienceData.map((exp) => (
        <Experience
          key={exp.title}
          title={exp.title}
          description={exp.description}
          tools={exp.tools}
        />
      ))}
    </section>
  );
};

export default Expertise;