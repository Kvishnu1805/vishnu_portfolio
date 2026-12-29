const accentStyles = [
  {
    icon: "border-cyan-400/25 bg-cyan-500/10 text-cyan-600 dark:text-cyan-300",
    streak: "rgba(34,211,238,0.85)",
    streak2: "rgba(59,130,246,0.5)",
    badge:
      "hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-cyan-700 dark:hover:text-cyan-300",
  },
  {
    icon: "border-blue-400/25 bg-blue-500/10 text-blue-600 dark:text-blue-300",
    streak: "rgba(59,130,246,0.85)",
    streak2: "rgba(139,92,246,0.5)",
    badge:
      "hover:border-blue-400/50 hover:bg-blue-500/10 hover:text-blue-700 dark:hover:text-blue-300",
  },
  {
    icon: "border-violet-400/25 bg-violet-500/10 text-violet-600 dark:text-violet-300",
    streak: "rgba(139,92,246,0.85)",
    streak2: "rgba(236,72,153,0.45)",
    badge:
      "hover:border-violet-400/50 hover:bg-violet-500/10 hover:text-violet-700 dark:hover:text-violet-300",
  },
  {
    icon: "border-emerald-400/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300",
    streak: "rgba(52,211,153,0.85)",
    streak2: "rgba(34,211,238,0.5)",
    badge:
      "hover:border-emerald-400/50 hover:bg-emerald-500/10 hover:text-emerald-700 dark:hover:text-emerald-300",
  },
  {
    icon: "border-indigo-400/25 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300",
    streak: "rgba(129,140,248,0.85)",
    streak2: "rgba(34,211,238,0.55)",
    badge:
      "hover:border-indigo-400/50 hover:bg-indigo-500/10 hover:text-indigo-700 dark:hover:text-indigo-300",
  },
  {
    icon: "border-sky-400/25 bg-sky-500/10 text-sky-600 dark:text-sky-300",
    streak: "rgba(56,189,248,0.85)",
    streak2: "rgba(139,92,246,0.5)",
    badge:
      "hover:border-sky-400/50 hover:bg-sky-500/10 hover:text-sky-700 dark:hover:text-sky-300",
  },
];

const SkillCategory = ({ category, index = 0 }) => {
  const accent = accentStyles[index % accentStyles.length];

  return (
    <article
      className="orbital-card skills-card flex h-full flex-col p-6"
      style={{
        "--card-delay": `${index * 70}ms`,
        "--card-streak": accent.streak,
        "--card-streak-2": accent.streak2,
      }}
    >
      <div className="flex items-start gap-3.5">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border shadow-sm ${accent.icon}`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.8"
            stroke="currentColor"
            className="h-5 w-5"
          >
            {index === 0 && (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m6.75 7.5-4.5 4.5 4.5 4.5m10.5-9 4.5 4.5-4.5 4.5m-3-12-6 15"
              />
            )}
            {index === 1 && (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"
              />
            )}
            {index === 2 && (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 0 0 2.25-2.25V6.75a2.25 2.25 0 0 0-2.25-2.25H6.75A2.25 2.25 0 0 0 4.5 6.75v10.5a2.25 2.25 0 0 0 2.25 2.25Zm.75-12h9v9h-9v-9Z"
              />
            )}
            {index === 3 && (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 5.625c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125"
              />
            )}
            {index === 4 && (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z"
              />
            )}
            {index === 5 && (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.32l-3.276 3.277a1.5 1.5 0 0 1-2.122-2.122l3.277-3.276a4.5 4.5 0 0 0-6.32 4.486c.048.58.024 1.193-.14 1.743m-.233 5.108-3.03 2.496"
              />
            )}
          </svg>
        </div>

        <div className="min-w-0">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
            {category.category}
          </h3>
          <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
            {category.description}
          </p>
        </div>
      </div>

      <div className="my-5 h-px bg-gradient-to-r from-slate-200 via-slate-200/60 to-transparent dark:from-white/10 dark:via-white/[0.06] dark:to-transparent" />

      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <span
            key={skill}
            className={`skill-badge cursor-default rounded-lg border border-slate-200/90 bg-slate-50/90 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 ${accent.badge}`}
          >
            {skill}
          </span>
        ))}
      </div>
    </article>
  );
};

export default SkillCategory;
