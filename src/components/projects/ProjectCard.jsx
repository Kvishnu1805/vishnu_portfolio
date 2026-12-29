import placementImg from "../../assets/images/projects/placement-opt.webp";
import portfolioImg from "../../assets/images/projects/portfolio-opt.webp";
import careeraiImg from "../../assets/images/projects/careerai-opt.webp";

const projectImages = {
  "smart-placement-cell": placementImg,
  "portfolio-website": portfolioImg,
  "career-ai": careeraiImg,
};

const ProjectCard = ({ project, onViewDetails, index = 0 }) => {
  const displayImage = project.image || projectImages[project.id];
  const isFeatured = project.id === "career-ai";
  const primaryHref = project.livelink || project.link || "https://github.com/Kvishnu1805";

  return (
    <article
      className={`orbital-card project-card group flex h-full flex-col ${
        isFeatured
          ? "ring-1 ring-cyan-400/35 dark:ring-cyan-400/40"
          : ""
      }`}
      style={{
        "--card-delay": `${index * 85}ms`,
        "--card-streak": isFeatured
          ? "rgba(34,211,238,0.95)"
          : "rgba(96,165,250,0.8)",
        "--card-streak-2": isFeatured
          ? "rgba(139,92,246,0.9)"
          : "rgba(139,92,246,0.55)",
      }}
    >
      {/* Preview image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-200 dark:bg-slate-900">
        <a
          href={primaryHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={
            project.livelink
              ? `View ${project.name} live site`
              : `View ${project.name} code repository`
          }
          className="block h-full w-full"
        >
          {displayImage ? (
            <img
              src={displayImage}
              alt={`${project.name} preview`}
              width="960"
              height="558"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-violet-500/10">
              <span className="text-sm font-medium text-slate-400">
                Project Preview
              </span>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-[#050816]/85 via-[#050816]/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

          <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-white/20 bg-[#050816]/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
              {project.category}
            </span>
          </div>

          <div className="absolute bottom-3.5 right-3.5 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-300/40 bg-[#050816]/75 text-cyan-300 backdrop-blur-md">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className="h-4 w-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25"
                />
              </svg>
            </span>
          </div>
        </a>
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3.5 h-[2px] w-12 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 transition-all duration-500 group-hover:w-24" />

        <h3 className="text-lg font-bold leading-snug text-slate-900 dark:text-white sm:text-xl">
          {project.name}
        </h3>

        <p className="mt-2.5 text-sm leading-6 text-slate-600 dark:text-slate-400">
          {project.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((technology) => (
            <span
              key={technology}
              className="skill-badge cursor-default rounded-md border border-slate-200/90 bg-slate-50/90 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:border-cyan-400/50 hover:text-cyan-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-cyan-300"
            >
              {technology}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="rounded-md border border-slate-200/90 bg-slate-50/90 px-2.5 py-1 text-[11px] font-medium text-slate-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
          {project.livelink && (
            <a
              href={project.livelink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-orbital-primary !px-4 !py-2 !text-xs"
            >
              <span>Live Demo</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => onViewDetails(project)}
            className="btn-orbital-glass group/btn !px-4 !py-2 !text-xs"
          >
            <span>View Details</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
              />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
