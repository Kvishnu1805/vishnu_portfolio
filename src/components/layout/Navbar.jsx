import { useEffect, useState } from "react";
import ThemeToggle from "../common/ThemeToggle";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Certifications", href: "#certifications" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleNavClick = (event, href) => {
    event.preventDefault();
    setIsMenuOpen(false);

    const target = document.querySelector(href);
    if (!target) return;

    const targetPosition =
      href === "#home"
        ? 0
        : target.getBoundingClientRect().top + window.scrollY - 88;

    window.scrollTo({
      top: Math.max(0, targetPosition),
      behavior: "smooth",
    });
  };

  useEffect(() => {
    let sectionOffsets = [];
    let ticking = false;

    const measureSections = () => {
      const scrollY = window.scrollY;
      sectionOffsets = navLinks
        .map((link) => {
          const section = document.querySelector(link.href);
          if (!section) return null;
          return {
            id: section.id,
            top: section.getBoundingClientRect().top + scrollY,
          };
        })
        .filter(Boolean);
    };

    const updateState = () => {
      ticking = false;
      const scrollY = window.scrollY;

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
      setScrollProgress(progress);

      setIsScrolled((prev) => {
        const next = scrollY > 24;
        return prev === next ? prev : next;
      });

      if (sectionOffsets.length === 0) {
        measureSections();
      }

      const activationPoint = scrollY + 130;
      const isAtBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 24;

      let current = "home";
      if (isAtBottom && sectionOffsets.length > 0) {
        current = sectionOffsets[sectionOffsets.length - 1].id;
      } else {
        for (const section of sectionOffsets) {
          if (activationPoint >= section.top) {
            current = section.id;
          }
        }
      }

      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateState);
      }
    };

    const handleResize = () => {
      measureSections();
      handleScroll();
      if (window.innerWidth >= 1024) {
        setIsMenuOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    measureSections();
    updateState();

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            measureSections();
            handleScroll();
          })
        : null;

    if (resizeObserver) {
      resizeObserver.observe(document.body);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="mx-auto w-full max-w-5xl">
        <nav
          aria-label="Primary navigation"
          className={`nav-pill relative flex h-[58px] items-center justify-between overflow-hidden rounded-2xl px-3.5 transition-all duration-300 sm:px-5 ${
            isScrolled ? "nav-pill-scrolled" : ""
          }`}
        >
          {/* Subtle top scroll progress bar */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />

          {/* Logo */}
          <a
            href="#home"
            onClick={(event) => handleNavClick(event, "#home")}
            className="group flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-offset-4"
            aria-label="Vishnu K home"
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-violet-500/25 text-cyan-600 shadow-[0_0_16px_rgba(34,211,238,0.2)] transition-transform duration-300 group-hover:scale-105 dark:text-cyan-300">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.75"
                stroke="currentColor"
                className="h-4 w-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 0 0 2.25-2.25V6.75a2.25 2.25 0 0 0-2.25-2.25H6.75A2.25 2.25 0 0 0 4.5 6.75v10.5a2.25 2.25 0 0 0 2.25 2.25Zm.75-12h9v9h-9v-9Z"
                />
              </svg>
            </span>

            <span className="gradient-text text-sm font-bold tracking-wider sm:text-[15px]">
              VK
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(event) => handleNavClick(event, link.href)}
                  className={`relative rounded-lg px-3 py-1.5 text-[13px] font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-slate-900/5 text-slate-950 ring-1 ring-slate-900/10 dark:bg-white/10 dark:text-white dark:ring-white/15"
                      : "text-slate-600 hover:bg-slate-900/[0.04] hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-white"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </div>

          {/* Desktop theme toggle */}
          <div className="hidden items-center lg:flex">
            <ThemeToggle />
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/70 bg-white/80 text-slate-700 transition-colors hover:border-cyan-400/60 hover:text-cyan-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.8"
                  stroke="currentColor"
                  className="h-4.5 w-4.5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.8"
                  stroke="currentColor"
                  className="h-4.5 w-4.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"
                  />
                </svg>
              )}
            </button>
          </div>
        </nav>

        {/* Mobile dropdown */}
        <div
          className={`overflow-hidden transition-all duration-300 lg:hidden ${
            isMenuOpen ? "mt-2 max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="nav-pill rounded-2xl p-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(event) => handleNavClick(event, link.href)}
                  className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "bg-cyan-500/10 text-cyan-700 dark:bg-white/10 dark:text-cyan-300"
                      : "text-slate-700 hover:bg-slate-900/5 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.9)]" />
                  )}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
