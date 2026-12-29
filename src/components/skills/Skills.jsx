import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import SkillCategory from "./SkillCategory";
import skills from "../../data/skills";
import ScrollReveal from "../common/ScrollReveal";

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative isolate overflow-hidden border-t border-slate-200/80 bg-white py-20 dark:border-white/[0.06] dark:bg-[#050816] sm:py-24"
    >
      <div className="obsidian-grid pointer-events-none absolute inset-0 -z-20 opacity-50 dark:opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-36 top-1/4 -z-10 h-80 w-80 rounded-full bg-blue-400/10 blur-[120px] dark:bg-blue-600/12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 bottom-10 -z-10 h-96 w-96 rounded-full bg-violet-400/10 blur-[140px] dark:bg-violet-600/12"
      />

      <ScrollReveal direction="up" duration={650} delay={40}>
        <Container>
          <SectionHeading
            eyebrow="Expertise"
            title="Technology expertise across the modern software lifecycle."
            description="A comprehensive technical skill set spanning Python backend, modern React frontend, MySQL databases, Agentic AI frameworks, and developer tools."
          />

          <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2 lg:grid-cols-3">
            {skills.map((category, index) => (
              <SkillCategory
                key={category.id}
                category={category}
                index={index}
              />
            ))}
          </div>
        </Container>
      </ScrollReveal>
    </section>
  );
};

export default Skills;
