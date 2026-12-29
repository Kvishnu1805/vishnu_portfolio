import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import ScrollReveal from "../common/ScrollReveal";

const highlights = [
  {
    value: "7.87",
    label: "BE CSE CGPA (2022–2026)",
    accent: "text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 border-cyan-400/20",
    streak: "rgba(34,211,238,0.8)",
    streak2: "rgba(59,130,246,0.5)",
    gradientValue: true,
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.26 10.147a60.438 60.438 0 0 1-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7 8.5v3.25"
      />
    ),
  },
  {
    value: "Full-Stack Web",
    label: "FastAPI, React.js, REST APIs, JWT auth, and role-based access control.",
    accent: "text-violet-600 dark:text-violet-400 bg-violet-500/10 border-violet-400/20",
    streak: "rgba(139,92,246,0.8)",
    streak2: "rgba(59,130,246,0.5)",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m8.25 9 3.75-3.75L15.75 9M8.25 15l3.75 3.75L15.75 15M3.75 12h16.5"
      />
    ),
  },
  {
    value: "Database & SQL",
    label: "MySQL, CRUD operations, and reliable backend database connectivity.",
    accent: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-400/20",
    streak: "rgba(52,211,153,0.8)",
    streak2: "rgba(34,211,238,0.5)",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 5.625c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125"
      />
    ),
  },
  {
    value: "Certified & AI-Ready",
    label: "QSpiders & Infosys Springboard certified; building with LangChain, RAG & LLMs.",
    accent: "text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-400/20",
    streak: "rgba(59,130,246,0.8)",
    streak2: "rgba(139,92,246,0.5)",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
      />
    ),
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden border-t border-slate-200/80 bg-slate-100/70 py-20 dark:border-white/[0.06] dark:bg-[#070b18] sm:py-24"
    >
      <div className="obsidian-grid pointer-events-none absolute inset-0 -z-20 opacity-45 dark:opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-24 -z-10 h-80 w-80 rounded-full bg-cyan-400/10 blur-[120px] dark:bg-cyan-500/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-96 w-96 rounded-full bg-violet-400/10 blur-[140px] dark:bg-violet-600/10"
      />

      <ScrollReveal direction="up" duration={650}>
        <Container>
          <SectionHeading
            eyebrow="About"
            title="Full-stack engineering with modern frameworks and AI tools."
            description="Building responsive web applications, developing scalable APIs, connecting databases, and exploring Generative & Agentic AI tools to solve real-world problems."
          />

          <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            {/* Bio paragraphs */}
            <div className="space-y-6">
              <div className="group relative pl-6">
                <span className="absolute left-0 top-2 h-[calc(100%-8px)] w-[2px] rounded-full bg-gradient-to-b from-cyan-400 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100" />
                <p className="text-base leading-8 text-slate-600 dark:text-slate-300/90 sm:text-lg">
                  I am a Python Full-Stack Developer and aspiring Agentic AI Developer
                  with strong skills in FastAPI, React.js, JavaScript (ES6+), SQL, MySQL,
                  and Tailwind CSS. I build responsive web applications, RESTful APIs,
                  JWT authentication, and role-based access control.
                </p>
              </div>

              <div className="group relative pl-6">
                <span className="absolute left-0 top-2 h-[calc(100%-8px)] w-[2px] rounded-full bg-gradient-to-b from-blue-500 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100" />
                <p className="text-base leading-8 text-slate-600 dark:text-slate-300/90 sm:text-lg">
                  Completed a Bachelor of Engineering (B.E.) in Computer Science and Engineering
                  (2022–2026) from Tamilnadu College of Engineering, Coimbatore, with a
                  CGPA of 7.87. Certified in Python Full Stack Development (QSpiders) and
                  React.js (Infosys Springboard).
                </p>
              </div>

              <div className="group relative pl-6">
                <span className="absolute left-0 top-2 h-[calc(100%-8px)] w-[2px] rounded-full bg-gradient-to-b from-violet-500 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100" />
                <p className="text-base leading-8 text-slate-600 dark:text-slate-300/90 sm:text-lg">
                  Currently deepening my agentic AI skills with LangChain, LangGraph,
                  RAG, and Gemini/OpenAI APIs. With two full-stack projects including
                  CareerAI, I am seeking an entry-level developer role to build practical,
                  real-world products.
                </p>
              </div>
            </div>

            {/* Highlight glass cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              {highlights.map((item) => (
                <div
                  key={item.value}
                  className="orbital-card p-6"
                  style={{
                    "--card-streak": item.streak,
                    "--card-streak-2": item.streak2,
                  }}
                >
                  <div
                    className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl border ${item.accent}`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.8"
                      stroke="currentColor"
                      className="h-5 w-5"
                    >
                      {item.icon}
                    </svg>
                  </div>

                  <p
                    className={
                      item.gradientValue
                        ? "gradient-text text-3xl font-bold"
                        : "text-xl font-bold text-slate-900 dark:text-white"
                    }
                  >
                    {item.value}
                  </p>

                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </ScrollReveal>
    </section>
  );
};

export default About;
