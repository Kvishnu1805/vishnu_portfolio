import contactInfo from "../../data/contact";
import profile from "../../data/profile";

const footerLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Certifications", href: "#certifications" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-slate-200/80 bg-slate-100/70 dark:border-white/[0.06] dark:bg-[#050816]">
      <div
        aria-hidden="true"
        className="footer-gradient-line h-px w-full opacity-70"
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <a
              href="#home"
              className="gradient-text inline-block text-lg font-bold tracking-tight"
            >
              {contactInfo.name}
            </a>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              {profile.role}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2.5">
            {footerLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-300"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-slate-200/80 pt-6 text-xs text-slate-500 dark:border-white/[0.06] dark:text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {contactInfo.name}. All rights reserved.
          </p>
          <p>Built with React &amp; Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
