import ProjectCard from "./ProjectCard";

function Projects() {
  const projectData = [
    {
      title: "Donuts House",
      description: "Website e-commerce donut dengan HTML & CSS",
      link: "https://github.com/zakijuniansyah",
    },
    {
      title: "Dhiraz.id",
      description: "Website toko online modern",
      link: "https://github.com/zakijuniansyah",
    },
    {
      title: "OneWay.id",
      description: "Landing page bisnis minimalis",
      link: "https://github.com/zakijuniansyah",
    },
  ];

  return (
    <section className="projects">
      <h2>My Project</h2>

      <div className="project-container">
        {projectData.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            link={project.link}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;
