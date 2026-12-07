import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#0B0C0E] py-12">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <BrandLogo className="h-5 w-5" />
            <span className="font-display text-sm font-bold tracking-[0.18em] text-[#F3EFEA] uppercase">
              ZenArch Studios
            </span>
          </div>
          <p className="mt-2 font-mono text-[11px] tracking-wider text-[#9E9B95]">
            AI CONSULTANCY • SPATIAL 3D • SAAS &amp; WEB • GENERATIVE VIDEO
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 font-mono text-xs text-[#9E9B95]">
          <a href="#services" className="hover:text-[#DEC49E]">
            Services
          </a>
          <a href="#work" className="hover:text-[#DEC49E]">
            Selected Work
          </a>
          <a href="#zenarch-ai" className="hover:text-[#DEC49E]">
            ZenArch AI
          </a>
          <a href="#credentials" className="hover:text-[#DEC49E]">
            Credentials
          </a>
          <a href="#contact" className="hover:text-[#DEC49E]">
            Contact
          </a>
        </div>

        <div className="font-mono text-[11px] text-[#9E9B95]">
          © {new Date().getFullYear()} ZenArch Studios ·{' '}
          <span className="text-[#C8A97E]">zenarchstudios.in</span>
        </div>
      </div>
    </footer>
  );
}
