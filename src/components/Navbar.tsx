import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onStartProject: () => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Selected Work', href: '#work' },
  { label: 'ZenArch AI', href: '#zenarch-ai' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onStartProject }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/[0.08] bg-[#0B0C0E]/82 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.55)]'
          : 'border-b border-white/[0.04] bg-[#0B0C0E]/55 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Mark */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="ZenArch Studios Home"
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[#C8A97E]/40 bg-[#14161A] transition-colors group-hover:border-[#C8A97E]">
            <BrandLogo className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-sm font-bold tracking-[0.16em] text-[#F3EFEA] uppercase">
              ZenArch Studios
            </span>
            <span className="font-mono text-[10px] tracking-[0.14em] text-[#9E9B95] uppercase">
              AI Consultancy &amp; Spatial Engineering
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="relative py-1 text-[13px] font-medium tracking-wide text-[#9E9B95] transition-colors hover:text-[#F3EFEA] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#C8A97E] after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onStartProject}
            className="hidden cursor-pointer items-center gap-2 rounded-lg border border-[#C8A97E]/70 bg-[#C8A97E] px-4 py-2 text-xs font-semibold tracking-wider text-[#0B0C0E] uppercase transition-all duration-200 hover:bg-[#DEC49E] hover:shadow-[0_0_24px_rgba(200,169,126,0.35)] sm:inline-flex"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#14161A] text-[#F3EFEA] md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#0B0C0E]/95 px-4 py-5 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="flex items-center justify-between rounded-lg border border-white/[0.05] bg-[#14161A]/70 px-4 py-3 text-sm font-medium text-[#F3EFEA] transition-colors hover:border-[#C8A97E]/40"
              >
                <span>{link.label}</span>
                <span className="font-mono text-[11px] text-[#C8A97E]">↗</span>
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onStartProject();
              }}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[#C8A97E] px-4 py-3 text-xs font-semibold tracking-wider text-[#0B0C0E] uppercase"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
