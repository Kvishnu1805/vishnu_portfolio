import placementImg from "../../assets/images/projects/placement-opt.webp";
import portfolioImg from "../../assets/images/projects/portfolio-opt.webp";
import careeraiImg from "../../assets/images/projects/careerai-opt.webp";

const projectImages = {
  "smart-placement-cell": placementImg,
  "portfolio-website": portfolioImg,
  "career-ai": careeraiImg,
};

const ProjectModal = ({ project, onClose }) => {
  if (!project) {
    return null;
  }

  const displayImage = project.image || projectImages[project.id];

  return (
    <div
      className="project-modal-backdrop fixed inset-0 z-[100] flex items-center justify-center overflow-hidden overscroll-none bg-[#050816]/80 p-3 backdrop-blur-md sm:p-4"
      onMouseDown={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="project-modal relative max-h-[90vh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#0a1022]"
        onMouseDown={(event) => event.stopPropagation()}
      >
        {/* Top gradient highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none sticky top-0 z-10 block h-[2px] w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
        />

        {/* Header */}
        <div className="relative overflow-hidden border-b border-slate-200 p-5 dark:border-white/10 sm:p-6">
          <div className="relative flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-300">
                {project.category}
              </p>

              <h2
                id="project-modal-title"
                className="mt-2 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl"
              >
                {project.name}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="shrink-0 rounded-xl border border-slate-200 bg-slate-50 p-2 text-slate-500 transition-colors duration-200 hover:border-red-300 hover:bg-red-50 hover:text-red-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-red-500/40 dark:hover:bg-red-500/10 dark:hover:text-red-400"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="space-y-6 p-5 sm:space-y-7 sm:p-6">
          {displayImage && (
            <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-white/10">
              <img
                src={displayImage}
                alt={`${project.name} preview`}
                width="960"
                height="558"
                decoding="async"
                className="max-h-72 w-full object-cover object-top"
              />
            </div>
          )}

          <div>
            <h3 className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-slate-900 dark:text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.85)]" />
              About the Project
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300/90 sm:text-base">
              {project.description}
            </p>
          </div>

          <div>
            <h3 className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-slate-900 dark:text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.85)]" />
              Key Highlights & Contributions
            </h3>
            <ul className="mt-3 space-y-2.5">
              {project.responsibilities.map((responsibility, index) => (
                <li
                  key={index}
                  className="flex gap-3 text-sm leading-6 text-slate-600 dark:text-slate-300/90"
                >
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  <span>{responsibility}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-slate-900 dark:text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.85)]" />
              Technologies Used
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="skill-badge cursor-default rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-cyan-400/50 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-200 sm:text-sm"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>

          {(project.link || project.livelink) && (
            <div className="flex flex-wrap gap-3 border-t border-slate-200 pt-6 dark:border-white/10">
              {project.livelink && (
                <a
                  href={project.livelink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-orbital-primary group"
                >
                  <span>Live Demo</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  >
                    ↗
                  </span>
                </a>
              )}

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    project.livelink
                      ? "btn-orbital-glass group"
                      : "btn-orbital-primary group"
                  }
                >
                  <span>View on GitHub</span>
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
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
