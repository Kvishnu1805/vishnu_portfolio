import { useEffect, useState } from "react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import projects from "../../data/projects";
import ScrollReveal from "../common/ScrollReveal";

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleViewDetails = (project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  useEffect(() => {
    if (!selectedProject) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        handleCloseModal();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <>
      <section
        id="projects"
        className="relative isolate overflow-hidden border-t border-slate-200/80 bg-slate-100/70 py-20 dark:border-white/[0.06] dark:bg-[#070b18] sm:py-24"
      >
        <div className="obsidian-grid pointer-events-none absolute inset-0 -z-20 opacity-45 dark:opacity-60" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-36 top-16 -z-10 h-96 w-96 rounded-full bg-cyan-400/10 blur-[140px] dark:bg-cyan-500/12"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 bottom-0 -z-10 h-96 w-96 rounded-full bg-violet-400/10 blur-[140px] dark:bg-violet-600/12"
        />

        <ScrollReveal direction="up" duration={650} delay={40}>
          <Container>
            <SectionHeading
              eyebrow="Projects"
              title="Selected work and software solutions."
              description="Full-stack web applications and AI-powered platforms built with FastAPI, React.js, MySQL, MongoDB, LangChain, and RAG."
            />

            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3 sm:mt-12">
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </div>
          </Container>
        </ScrollReveal>
      </section>

      <ProjectModal project={selectedProject} onClose={handleCloseModal} />
    </>
  );
};

export default Projects;
