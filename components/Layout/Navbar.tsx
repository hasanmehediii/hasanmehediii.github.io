import React, { useState, useEffect } from 'react';
import { Menu, X, Terminal, FileText } from 'lucide-react';
import { NAV_LINKS } from '../../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        docHeight > 0 ? Math.min((y / docHeight) * 100, 100) : 0
      );
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['hero', ...NAV_LINKS.map((l) => l.href.replace('#', ''))];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'top-0 px-0' : 'top-4 px-4 sm:px-6'
      }`}
    >
      <div
        className={`relative mx-auto overflow-hidden transition-all duration-300 ${
          scrolled
            ? 'w-full rounded-none border-b border-cyber-primary/20 bg-cyber-black/85 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl'
            : 'max-w-6xl rounded-full border border-cyber-primary/25 bg-cyber-black/75 shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl'
        }`}
      >
        {/* Scroll progress indicator (visible when docked) */}
        <div
          className={`pointer-events-none absolute left-0 top-0 h-[2px] bg-gradient-to-r from-cyber-secondary via-cyber-primary to-emerald-300 transition-opacity duration-300 ${
            scrolled ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ width: `${scrollProgress}%` }}
          aria-hidden="true"
        />

        <div
          className={`mx-auto transition-all duration-300 ${
            scrolled ? 'container px-4 sm:px-6 lg:px-8' : 'px-4 sm:px-6'
          }`}
        >
          <div className="flex h-14 items-center justify-between sm:h-16">
            <a
              href="#hero"
              className="group flex flex-shrink-0 items-center gap-2.5 rounded-full py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber-primary"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-cyber-primary/30 bg-cyber-primary/10 text-cyber-primary transition-all duration-300 group-hover:border-cyber-primary group-hover:shadow-[0_0_14px_rgba(0,255,65,0.3)] sm:h-9 sm:w-9">
                <Terminal className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              </span>
              <span className="font-mono text-base font-bold tracking-tight text-white transition-colors group-hover:text-cyber-primary sm:text-lg">
                &lt;Mehedi <span className="text-cyber-primary">/&gt;</span>
              </span>
            </a>

            <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((link, index) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative rounded-full px-3 py-2 font-mono text-xs tracking-wide transition-all duration-200 xl:px-3.5 xl:text-sm ${
                      isActive
                        ? 'bg-cyber-primary/15 text-cyber-primary'
                        : 'text-slate-300 hover:bg-white/[0.05] hover:text-cyber-primary'
                    }`}
                  >
                    <span className="mr-1 text-cyber-primary/80">
                      0{index + 1}.
                    </span>
                    {link.name}
                    {isActive && (
                      <span
                        className="absolute bottom-1 left-3 right-3 h-[1.5px] rounded-full bg-cyber-primary shadow-[0_0_8px_#00ff41]"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}

              <a
                href="resume.pdf"
                download
                className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-cyber-primary/45 bg-cyber-primary/[0.08] px-4 py-2 font-mono text-xs font-bold text-cyber-primary transition-all duration-200 hover:border-cyber-primary hover:bg-cyber-primary hover:text-black hover:shadow-[0_0_18px_rgba(0,255,65,0.28)]"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                Resume
              </a>
            </nav>

            <div className="flex lg:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
                aria-expanded={isOpen}
                aria-controls="mobile-navigation"
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.04] p-2 text-cyber-primary transition-colors hover:border-cyber-primary/40 hover:bg-cyber-primary/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyber-primary"
              >
                {isOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          id="mobile-navigation"
          className={`mx-auto border border-cyber-primary/20 bg-cyber-black/95 backdrop-blur-xl lg:hidden ${
            scrolled
              ? 'w-full rounded-none border-x-0 border-t-0'
              : 'mt-2 max-w-6xl rounded-2xl shadow-[0_16px_40px_rgba(0,0,0,0.6)]'
          }`}
        >
          <div className="space-y-1 px-4 pb-4 pt-3">
            {NAV_LINKS.map((link, index) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 font-mono text-sm transition-colors ${
                    isActive
                      ? 'border border-cyber-primary/25 bg-cyber-primary/10 text-cyber-primary'
                      : 'text-slate-300 hover:bg-white/[0.04] hover:text-cyber-primary'
                  }`}
                >
                  <span>
                    <span className="mr-2 text-cyber-primary/80">
                      0{index + 1}.
                    </span>
                    {link.name}
                  </span>
                  <span className="text-xs text-cyber-primary/50">&gt;</span>
                </a>
              );
            })}

            <div className="pt-2">
              <a
                href="resume.pdf"
                download
                onClick={() => setIsOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-cyber-primary/50 bg-cyber-primary/10 px-4 py-2.5 font-mono text-sm font-bold text-cyber-primary transition-colors hover:bg-cyber-primary hover:text-black"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
