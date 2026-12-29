import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import ScrollReveal from "../common/ScrollReveal";
import certifications from "../../data/certifications";

const certAccents = [
  {
    icon: "border-cyan-400/25 bg-cyan-500/10 text-cyan-600 dark:text-cyan-300",
    streak: "rgba(34,211,238,0.85)",
    streak2: "rgba(59,130,246,0.5)",
  },
  {
    icon: "border-violet-400/25 bg-violet-500/10 text-violet-600 dark:text-violet-300",
    streak: "rgba(139,92,246,0.85)",
    streak2: "rgba(34,211,238,0.5)",
  },
];

const Certifications = () => {
  return (
    <section
      id="certifications"
      className="relative isolate overflow-hidden border-t border-slate-200/80 bg-white py-20 dark:border-white/[0.06] dark:bg-[#050816] sm:py-24"
    >
      <div className="obsidian-grid pointer-events-none absolute inset-0 -z-20 opacity-50 dark:opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-36 top-20 -z-10 h-96 w-96 rounded-full bg-cyan-400/10 blur-[140px] dark:bg-cyan-500/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 bottom-10 -z-10 h-96 w-96 rounded-full bg-violet-400/10 blur-[140px] dark:bg-violet-600/10"
      />

      <ScrollReveal direction="up" duration={650} delay={40}>
        <Container>
          <SectionHeading
            eyebrow="Credentials"
            title="Certifications & professional training."
            description="Specialized full-stack training and recognized certifications that validate hands-on programming and web development expertise."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2 sm:mt-12">
            {certifications.map((cert, index) => {
              const accent = certAccents[index % certAccents.length];
              return (
                <article
                  key={cert.id}
                  className="orbital-card cert-card flex h-full flex-col p-6 sm:p-7"
                  style={{
                    "--card-delay": `${index * 90}ms`,
                    "--card-streak": accent.streak,
                    "--card-streak-2": accent.streak2,
                  }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${accent.icon}`}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="1.8"
                          stroke="currentColor"
                          className="h-6 w-6"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z"
                          />
                        </svg>
                      </div>

                      <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                          {cert.title}
                        </h3>
                        <p className="mt-0.5 text-sm font-semibold text-cyan-700 dark:text-cyan-300">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="h-3.5 w-3.5"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Verified
                    </span>
                  </div>

                  <div className="my-5 h-px bg-gradient-to-r from-slate-200 via-slate-200/60 to-transparent dark:from-white/10 dark:via-white/[0.06] dark:to-transparent" />

                  <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
                    {cert.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2 pt-1">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="skill-badge cursor-default rounded-lg border border-slate-200/90 bg-slate-50/90 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-cyan-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:text-cyan-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </ScrollReveal>
    </section>
  );
};

export default Certifications;
