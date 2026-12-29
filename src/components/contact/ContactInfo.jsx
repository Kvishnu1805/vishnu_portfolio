import { useEffect, useRef, useState } from "react";
import contactInfo from "../../data/contact";

const ContactInfo = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const emailTimerRef = useRef(null);
  const phoneTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (emailTimerRef.current) clearTimeout(emailTimerRef.current);
      if (phoneTimerRef.current) clearTimeout(phoneTimerRef.current);
    };
  }, []);

  const subject = encodeURIComponent(
    "Software Development & Career Inquiry — Vishnu K"
  );
  const body = encodeURIComponent(
    "Hi Vishnu,\n\nI came across your portfolio and would like to discuss an opportunity / project with you.\n\nBest regards,"
  );
  const mailtoUrl = `mailto:${contactInfo.email}?subject=${subject}&body=${body}`;
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    contactInfo.email
  )}&su=${subject}&body=${body}`;

  const handleCopyEmail = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (navigator.clipboard) {
      navigator.clipboard
        .writeText(contactInfo.email)
        .then(() => {
          setCopiedEmail(true);
          if (emailTimerRef.current) clearTimeout(emailTimerRef.current);
          emailTimerRef.current = setTimeout(() => setCopiedEmail(false), 2500);
        })
        .catch(() => {});
    }
  };

  const handleCopyPhone = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (navigator.clipboard) {
      navigator.clipboard
        .writeText(contactInfo.phone)
        .then(() => {
          setCopiedPhone(true);
          if (phoneTimerRef.current) clearTimeout(phoneTimerRef.current);
          phoneTimerRef.current = setTimeout(() => setCopiedPhone(false), 2500);
        })
        .catch(() => {});
    }
  };

  return (
    <div
      className="orbital-card mx-auto w-full max-w-5xl p-6 sm:p-8"
      style={{
        "--card-streak": "rgba(34,211,238,0.85)",
        "--card-streak-2": "rgba(139,92,246,0.7)",
      }}
    >
      <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
            Let&apos;s connect
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Reach out directly or download my latest resume.
          </p>
        </div>

        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
          Open to Work
        </span>
      </div>

      {/* Contact cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* Email */}
        <div
          onClick={() => {
            window.location.href = mailtoUrl;
          }}
          className="orbital-card flex cursor-pointer flex-col justify-between p-4"
          style={{
            "--card-streak": "rgba(34,211,238,0.75)",
            "--card-streak-2": "rgba(59,130,246,0.5)",
          }}
        >
          <div className="flex w-full items-center gap-3">
            <div className="contact-icon text-cyan-600 dark:text-cyan-300">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.8"
                stroke="currentColor"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25H4.5a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.026 1.925l-7.5 4.75a2.25 2.25 0 0 1-2.448 0l-7.5-4.75a2.25 2.25 0 0 1-1.026-1.925V6.75"
                />
              </svg>
            </div>
            <div className="min-w-0 flex-1">
              <p className="contact-label">Email</p>
              <p className="mt-0.5 truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                {contactInfo.email}
              </p>
            </div>
            <span className="contact-arrow shrink-0 text-cyan-500">→</span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-200/70 pt-3 dark:border-white/[0.08]">
            <a
              href={mailtoUrl}
              onClick={(e) => e.stopPropagation()}
              className="rounded-md border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-semibold text-cyan-700 transition-colors hover:bg-cyan-500/20 dark:text-cyan-300"
            >
              Mail App
            </a>
            <a
              href={gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition-colors hover:bg-slate-200 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300 dark:hover:bg-white/10"
            >
              Gmail ↗
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="ml-auto rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 transition-colors hover:border-cyan-400/50 hover:text-cyan-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300 dark:hover:text-cyan-300"
            >
              {copiedEmail ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>

        {/* Phone */}
        <div
          className="orbital-card flex flex-col justify-between p-4"
          style={{
            "--card-streak": "rgba(139,92,246,0.75)",
            "--card-streak-2": "rgba(59,130,246,0.5)",
          }}
        >
          <div className="flex w-full items-center gap-3">
            <div className="contact-icon text-violet-600 dark:text-violet-300">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.8"
                stroke="currentColor"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.09l-4.423-1.106a1.125 1.125 0 0 0-1.173.417l-.97 1.183a1.125 1.125 0 0 1-1.21.337 12.035 12.035 0 0 1-7.195-7.195 1.125 1.125 0 0 1 .337-1.21l1.183-.97c.348-.285.51-.74.417-1.173L6.77 3.902A1.125 1.125 0 0 0 5.68 3.05H4.5A2.25 2.25 0 0 0 2.25 5.3v1.45Z"
                />
              </svg>
            </div>
            <div className="min-w-0 flex-1">
              <p className="contact-label">Phone</p>
              <p className="mt-0.5 text-sm font-medium text-slate-900 dark:text-slate-100">
                {contactInfo.phone}
              </p>
            </div>
            <span className="contact-arrow shrink-0 text-violet-500">→</span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-200/70 pt-3 dark:border-white/[0.08]">
            <a
              href={`tel:${contactInfo.phone.replace(/\s+/g, "")}`}
              className="rounded-md border border-violet-400/25 bg-violet-500/10 px-2.5 py-1 text-[11px] font-semibold text-violet-700 transition-colors hover:bg-violet-500/20 dark:text-violet-300"
            >
              Call
            </a>
            <button
              type="button"
              onClick={handleCopyPhone}
              className="ml-auto rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 transition-colors hover:border-violet-400/50 hover:text-violet-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300 dark:hover:text-violet-300"
            >
              {copiedPhone ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>

        {/* Location */}
        <div
          className="orbital-card flex flex-col justify-between p-4 sm:col-span-2 lg:col-span-1"
          style={{
            "--card-streak": "rgba(52,211,153,0.75)",
            "--card-streak-2": "rgba(34,211,238,0.5)",
          }}
        >
          <div className="flex w-full items-center gap-3">
            <div className="contact-icon text-emerald-600 dark:text-emerald-300">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.8"
                stroke="currentColor"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 10.5c0 7.142-7.5 10.5-7.5 10.5S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                />
              </svg>
            </div>
            <div className="min-w-0 flex-1">
              <p className="contact-label">Location</p>
              <p className="mt-0.5 text-sm font-medium text-slate-900 dark:text-slate-100">
                {contactInfo.location}
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center border-t border-slate-200/70 pt-3 text-[11px] font-medium text-slate-500 dark:border-white/[0.08] dark:text-slate-400">
            <span>Available for on-site & remote roles</span>
          </div>
        </div>
      </div>

      {/* Bottom row: Social links + Resume downloads */}
      <div className="mt-7 flex flex-col items-stretch justify-between gap-5 border-t border-slate-200/70 pt-6 dark:border-white/[0.08] md:flex-row md:items-center">
        <div className="flex flex-wrap justify-center gap-2.5 md:justify-start">
          {contactInfo.socialLinks.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-button group"
            >
              <span>{social.name}</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-end">
          <a
            href={contactInfo.resumePdf || "/VISHNU.pdf"}
            download="VISHNU.pdf"
            className="resume-btn-outline group w-full sm:w-auto"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.8"
              stroke="currentColor"
              className="h-4 w-4 shrink-0 text-cyan-500 transition-transform duration-200 group-hover:translate-y-0.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14"
              />
            </svg>
            <span>Download Resume (.PDF)</span>
          </a>

          <a
            href={contactInfo.resumeDoc || "/VISHNU.docx"}
            download="VISHNU.docx"
            className="resume-btn-outline-alt group w-full sm:w-auto"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.8"
              stroke="currentColor"
              className="h-4 w-4 shrink-0 text-emerald-500 transition-transform duration-200 group-hover:translate-y-0.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m.75 12 3 3m0 0 3-3m-3 3v-6m-1.5-9H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
              />
            </svg>
            <span>Download Resume (.DOCX)</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;
