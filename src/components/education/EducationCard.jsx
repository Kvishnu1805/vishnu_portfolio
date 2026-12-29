const accents = [
  {
    badge:
      "border-cyan-400/25 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
    score:
      "border-cyan-400/25 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
    streak: "rgba(34,211,238,0.85)",
    streak2: "rgba(59,130,246,0.5)",
  },
  {
    badge:
      "border-violet-400/25 bg-violet-500/10 text-violet-700 dark:text-violet-300",
    score:
      "border-violet-400/25 bg-violet-500/10 text-violet-700 dark:text-violet-300",
    streak: "rgba(139,92,246,0.85)",
    streak2: "rgba(59,130,246,0.5)",
  },
  {
    badge:
      "border-blue-400/25 bg-blue-500/10 text-blue-700 dark:text-blue-300",
    score:
      "border-blue-400/25 bg-blue-500/10 text-blue-700 dark:text-blue-300",
    streak: "rgba(59,130,246,0.85)",
    streak2: "rgba(34,211,238,0.5)",
  },
];

const EducationCard = ({ item, index = 0 }) => {
  const accent = accents[index % accents.length];

  return (
    <div
      className="orbital-card p-6"
      style={{
        "--card-streak": accent.streak,
        "--card-streak-2": accent.streak2,
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span
          className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${accent.badge}`}
        >
          {item.duration || "Completed"}
        </span>

        {item.percentage && (
          <span
            className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold ${accent.score}`}
          >
            {item.percentage}
          </span>
        )}
      </div>

      <h3 className="mt-4 text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl">
        {item.degree}
      </h3>

      <div className="mt-2.5 flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.8"
          stroke="currentColor"
          className="h-4 w-4 shrink-0 text-cyan-500/80"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4.26 10.147a60.438 60.438 0 0 1-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7 8.5v3.25"
          />
        </svg>
        <span>{item.institution}</span>
      </div>
    </div>
  );
};

export default EducationCard;
