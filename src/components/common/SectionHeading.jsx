const SectionHeading = ({ eyebrow, title, description }) => {
  return (
    <div className="section-heading mb-10 max-w-3xl sm:mb-12">
      {eyebrow && (
        <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-slate-200/80 bg-white/75 px-3.5 py-1.5 backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.04]">
          <span className="section-heading-dot h-1.5 w-1.5 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(34,211,238,0.85)] dark:bg-cyan-400" />
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-300">
            {eyebrow}
          </p>
        </div>
      )}

      <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[2.6rem]">
        {title}
      </h2>

      {description && (
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-400 sm:text-lg sm:leading-8">
          {description}
        </p>
      )}

      <div className="mt-6 flex items-center gap-2.5">
        <span className="h-[2px] w-14 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500" />
        <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_10px_rgba(167,139,250,0.8)]" />
      </div>
    </div>
  );
};

export default SectionHeading;
