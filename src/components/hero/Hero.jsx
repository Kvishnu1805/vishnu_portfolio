import Container from "../common/Container";
import profileImage from "../../assets/images/profile-opt.webp";
import profile from "../../data/profile";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-slate-50 pb-20 pt-28 dark:bg-[#050816] sm:pb-24 sm:pt-32 lg:pb-28 lg:pt-36"
    >
      {/* Crisp subtle obsidian grid */}
      <div className="obsidian-grid pointer-events-none absolute inset-0 -z-20 opacity-70 dark:opacity-100" />

      {/* Radial vignette so grid softly fades at edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(248,250,252,0.75)_100%)] dark:bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(5,8,22,0.78)_100%)]"
      />

      {/* Volumetric aurora lights */}
      <div
        aria-hidden="true"
        className="hero-light-cyan pointer-events-none absolute left-[8%] top-[18%] -z-10 h-72 w-72 rounded-full bg-cyan-400/20 blur-[120px] dark:bg-cyan-500/20 sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="hero-light-purple pointer-events-none absolute -right-24 top-[10%] -z-10 h-80 w-80 rounded-full bg-violet-400/20 blur-[130px] dark:bg-violet-600/20 sm:h-[26rem] sm:w-[26rem]"
      />
      <div
        aria-hidden="true"
        className="hero-light-blue pointer-events-none absolute bottom-[-100px] left-1/3 -z-10 h-72 w-72 rounded-full bg-blue-400/15 blur-[120px] dark:bg-blue-600/15"
      />

      {/* Decorative subtle orbital corner arcs */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 360"
        className="pointer-events-none absolute -right-20 -top-20 -z-10 hidden h-80 w-80 text-cyan-400/20 lg:block"
      >
        <circle cx="180" cy="180" r="145" fill="none" stroke="currentColor" strokeWidth="1" />
        <circle cx="180" cy="325" r="3" fill="currentColor" />
      </svg>

      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(280px,380px)_1fr] lg:gap-16 xl:gap-20">
          {/* ========================================
              ORBITAL NEURAL HALO PORTRAIT
          ======================================== */}
          <div className="hero-fade-up flex justify-center">
            <div className="relative flex items-center justify-center">
              {/* Soft volumetric halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-cyan-400/25 via-blue-500/20 to-violet-500/25 blur-3xl dark:from-cyan-400/30 dark:via-blue-500/25 dark:to-violet-500/30"
              />

              {/* Main circular portrait ring */}
              <div className="relative h-52 w-52 rounded-full bg-gradient-to-tr from-cyan-400 via-blue-500 to-violet-500 p-[3px] shadow-[0_0_45px_-8px_rgba(34,211,238,0.55),0_0_70px_-14px_rgba(139,92,246,0.45)] sm:h-64 sm:w-64">
                <div className="h-full w-full overflow-hidden rounded-full bg-slate-100 p-1 dark:bg-[#070b18]">
                  <img
                    src={profileImage}
                    alt={`${profile.name} portrait`}
                    width="256"
                    height="256"
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full rounded-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ========================================
              HERO CONTENT
          ======================================== */}
          <div className="max-w-3xl text-center lg:text-left">
            {/* Skill Pill Badge */}
            <div className="hero-fade-up inline-flex max-w-full flex-wrap items-center justify-center gap-2.5 rounded-2xl border border-slate-200/90 bg-white/80 px-4 py-1.5 backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04] sm:rounded-full lg:justify-start">
              <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(34,211,238,0.9)] dark:bg-cyan-400" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-700 dark:text-slate-300 sm:text-xs">
                {profile.experience}
              </p>
            </div>

            {/* Name */}
            <h1 className="hero-fade-up-delay-1 mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 dark:text-white sm:text-6xl lg:text-7xl">
              {profile.name}
            </h1>

            {/* Gradient Role Subtitle */}
            <h2 className="hero-fade-up-delay-2 gradient-text mt-4 text-lg font-semibold leading-snug sm:text-2xl lg:text-[1.65rem]">
              {profile.role}
            </h2>

            {/* Summary */}
            <p className="hero-fade-up-delay-3 mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300/90 sm:text-lg sm:leading-8 lg:mx-0">
              {profile.summary}
            </p>

            {/* CTA Buttons */}
            <div className="hero-fade-up-delay-3 mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 lg:justify-start">
              <a href="#projects" className="btn-orbital-primary group w-full sm:w-auto">
                <span>View Projects</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                  />
                </svg>
              </a>

              <a href="#contact" className="btn-orbital-glass w-full sm:w-auto">
                <span>Contact Me</span>
              </a>
            </div>

            {/* Status Strip */}
            <div className="hero-fade-up-delay-3 mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm lg:justify-start">
              <span className="inline-flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.85)]" />
                Available for opportunities
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                •
              </span>
              <span>Thanjavur, India</span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                •
              </span>
              <span>B.E. CSE 2026</span>
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom smooth gradient transition into next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-100/90 to-transparent dark:from-[#070b18]"
      />
    </section>
  );
};

export default Hero;
