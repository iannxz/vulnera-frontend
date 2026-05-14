import { useState, useEffect } from "react";
import { copy } from "@/lib/copy";

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const navLinks = [
    { href: "#operation", label: "Operation" },
    { href: "#services", label: "Services" },
    { href: "#methodology", label: "Method" },
    { href: "#team", label: "Team" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3 bg-[hsl(0_0%_4%/0.72)] backdrop-blur-xl border-b border-white/[0.06] shadow-[0_1px_24px_-6px_hsl(268_83%_62%/0.08)]"
            : "py-5 bg-transparent border-b border-transparent"
        }`}
      >
        <div className="flex items-center justify-between px-6 md:px-10 max-w-[1440px] mx-auto">
          {/* Logo */}
          <a
            href="#top"
            className="font-display text-[13px] font-semibold tracking-[0.35em] text-ink hover:text-accent transition-colors duration-300 flex items-center gap-3"
          >
            <span className="relative inline-flex items-center justify-center h-7 w-7 border border-accent/40">
              <span className="h-2 w-2 bg-accent" />
              <span className="absolute inset-0 border border-accent/10" style={{ transform: "rotate(45deg)" }} />
            </span>
            {copy.brand}
          </a>

          {/* Center nav — desktop */}
          <nav className="hidden md:flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-[0.2em]">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-4 py-2 text-ink-dim hover:text-ink transition-colors duration-300 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-0 bg-accent/60 group-hover:w-3/4 transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-4">
            {/* Status indicator */}
            <div className="hidden sm:flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-ink-dim">
              <span className="relative inline-block h-1.5 w-1.5">
                <span className="absolute inset-0 rounded-full bg-emerald-400 animate-pulse" />
                <span className="absolute inset-0 rounded-full bg-emerald-400/30 blur-[3px]" />
              </span>
              <span className="hidden lg:inline">{copy.footer.status}</span>
            </div>

            {/* Contact button — desktop */}
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.2em] px-5 py-2.5 border border-accent/30 text-ink-dim hover:text-ink hover:border-accent hover:bg-accent/[0.06] transition-all duration-300 hover:shadow-[0_0_20px_-4px_hsl(268_83%_62%/0.2)]"
            >
              <span className="h-1 w-1 bg-accent" />
              Contact
            </a>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden flex flex-col items-center justify-center w-8 h-8 gap-[5px] group"
              aria-label="Menu"
            >
              <span className={`block h-px w-5 bg-ink transition-all duration-300 origin-center ${mobileOpen ? "rotate-45 translate-y-[3px]" : ""}`} />
              <span className={`block h-px w-5 bg-ink transition-all duration-300 origin-center ${mobileOpen ? "-rotate-45 -translate-y-[3px]" : ""}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-500 md:hidden ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 bg-[hsl(0_0%_4%/0.92)] backdrop-blur-2xl" onClick={() => setMobileOpen(false)} />
        <nav className="relative z-10 flex flex-col items-start justify-center h-full px-8 gap-1">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="font-display text-3xl font-medium text-ink-dim hover:text-ink transition-colors duration-300 py-3 flex items-center gap-4"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <span className="font-mono-tech text-[10px] text-accent tracking-[0.2em]">0{i + 1}</span>
              {link.label}
            </a>
          ))}
          <div className="mt-8 pt-6 border-t border-line w-full">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.25em] px-6 py-3.5 border border-accent/40 text-ink hover:bg-accent/[0.08] transition-all duration-300"
            >
              <span className="h-1.5 w-1.5 bg-accent" />
              Contact
            </a>
          </div>
          {/* Mobile status */}
          <div className="absolute bottom-8 left-8 flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-ink-dim">
            <span className="relative inline-block h-1.5 w-1.5">
              <span className="absolute inset-0 rounded-full bg-emerald-400 animate-pulse" />
            </span>
            {copy.footer.status}
          </div>
        </nav>
      </div>
    </>
  );
};
export default Nav;
