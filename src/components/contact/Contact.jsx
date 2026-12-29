import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import ContactInfo from "./ContactInfo";
import ScrollReveal from "../common/ScrollReveal";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden border-t border-slate-200/80 bg-white py-20 dark:border-white/[0.06] dark:bg-[#050816] sm:py-24"
    >
      <div className="obsidian-grid pointer-events-none absolute inset-0 -z-20 opacity-50 dark:opacity-70" />
      <div
        aria-hidden="true"
        className="hero-light-cyan pointer-events-none absolute -left-36 top-16 -z-10 h-96 w-96 rounded-full bg-cyan-400/10 blur-[140px] dark:bg-cyan-500/12"
      />
      <div
        aria-hidden="true"
        className="hero-light-purple pointer-events-none absolute -right-36 bottom-0 -z-10 h-96 w-96 rounded-full bg-violet-400/10 blur-[140px] dark:bg-violet-600/12"
      />

      <ScrollReveal direction="up" duration={650} delay={40}>
        <Container>
          <SectionHeading
            eyebrow="Contact"
            title="Let's build something meaningful."
            description="Interested in discussing Python full-stack roles, Agentic AI projects, or engineering opportunities? Get in touch."
          />

          <div className="mt-10 sm:mt-12">
            <ContactInfo />
          </div>
        </Container>
      </ScrollReveal>
    </section>
  );
};

export default Contact;
