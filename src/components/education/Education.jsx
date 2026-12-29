import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import EducationTimeline from "./EducationTimeline";
import education from "../../data/education";
import ScrollReveal from "../common/ScrollReveal";

const Education = () => {
  return (
    <section
      id="education"
      className="relative isolate overflow-hidden border-t border-slate-200/80 bg-slate-100/70 py-20 dark:border-white/[0.06] dark:bg-[#070b18] sm:py-24"
    >
      <div className="obsidian-grid pointer-events-none absolute inset-0 -z-20 opacity-45 dark:opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-36 top-1/4 -z-10 h-80 w-80 rounded-full bg-cyan-400/10 blur-[130px] dark:bg-cyan-500/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 bottom-10 -z-10 h-96 w-96 rounded-full bg-violet-400/10 blur-[140px] dark:bg-violet-600/10"
      />

      <Container>
        <ScrollReveal direction="up" duration={650}>
          <SectionHeading
            eyebrow="Education"
            title="Academic foundations that shaped my technology journey."
            description="Academic background in Computer Science and Engineering, building a solid foundation in software development, data structures, and computer science principles."
          />
        </ScrollReveal>

        <div className="mt-10 sm:mt-14">
          <EducationTimeline education={education} />
        </div>
      </Container>
    </section>
  );
};

export default Education;
