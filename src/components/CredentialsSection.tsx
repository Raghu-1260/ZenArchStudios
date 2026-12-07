import { Award, Check, Compass, ShieldCheck } from 'lucide-react';
import { ENGAGEMENT_MODELS } from '../data/studioData';
import { useReveal } from '../hooks/useReveal';

interface CredentialsSectionProps {
  onSelectEngagement: (title: string) => void;
}

const STUDIO_METRICS = [
  { value: '40+', label: 'Spatial, AI & Web Launches' },
  { value: '60 FPS', label: 'Target WebGL Frame Budget' },
  { value: '100%', label: 'Client IP & Source Ownership' },
  { value: 'Global', label: 'Remote Consultancy • IST / UTC' },
];

export function CredentialsSection({ onSelectEngagement }: CredentialsSectionProps) {
  const { ref, visible } = useReveal();

  return (
    <section
      id="credentials"
      className="relative border-t border-white/[0.06] bg-[#0B0C0E] py-24 sm:py-28"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal-base ${
          visible ? 'reveal-visible' : ''
        }`}
      >
        {/* Top Leadership & Studio Identity Row */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Dual Portrait Editorial Frame */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-12 gap-3.5">
              <div className="col-span-7 overflow-hidden rounded-2xl border border-[#C8A97E]/30 bg-[#14161A] p-2 shadow-2xl">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#0B0C0E]">
                  <img
                    src="/images/founder-portrait.jpg"
                    alt="Raghu Ram — Founder and Architectural Visualizer at ZenArch Studios"
                    className="h-full w-full object-cover object-top"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0C0E]/90 via-[#0B0C0E]/20 to-transparent" />
                  <div className="absolute right-3 bottom-3 left-3">
                    <div className="rounded-lg border border-[#C8A97E]/40 bg-[#0B0C0E]/88 px-3 py-2 backdrop-blur-md">
                      <div className="font-display text-sm font-bold tracking-wide text-[#F3EFEA]">
                        Raghu Ram
                      </div>
                      <div className="mt-0.5 font-mono text-[9.5px] tracking-[0.16em] text-[#DEC49E] uppercase">
                        FOUNDER • ARCHITECTURAL VISUALIZER
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-span-5 flex flex-col justify-between gap-3.5">
                <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#14161A] p-2">
                  <div className="relative aspect-[3/5] overflow-hidden rounded-xl bg-[#0B0C0E]">
                    <img
                      src="/images/founder-studio.jpg"
                      alt="Raghu Ram in the ZenArch Studios spatial visualization workstation"
                      className="h-full w-full object-cover object-center"
                      loading="lazy"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0C0E]/75 via-transparent to-transparent" />
                  </div>
                </div>

                <div className="rounded-xl border border-[#C8A97E]/25 bg-[#14161A] p-3.5">
                  <div className="font-mono text-[10px] tracking-widest text-[#C8A97E] uppercase">
                    ARCHVIZ // STUDIO ETHOS
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#9E9B95]">
                    Direct creative &amp; technical stewardship from clay wireframe to final frame
                    and live deployment.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Credentials Copy & Metrics */}
          <div className="lg:col-span-7">
            <div className="mb-3 flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-[#C8A97E] uppercase">
              <Award className="h-3.5 w-3.5" />
              <span>// 04 — CREDENTIALS &amp; STUDIO LEADERSHIP</span>
            </div>

            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F3EFEA] sm:text-4xl lg:text-5xl">
              Led by Raghu Ram. Built for Spatial &amp; AI Craft.
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#9E9B95]">
              Founded by Architectural Visualizer &amp; Spatial Technologist{' '}
              <span className="font-medium text-[#F3EFEA]">Raghu Ram</span>, ZenArch Studios
              operates as a focused independent consultancy. Every spatial 3D configurator,
              AI-powered SaaS platform, and photorealistic film is directed hands-on—bridging
              cinematic visualization with senior full-stack software engineering.
            </p>

            {/* Trust Pillars */}
            <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-[#14161A]/80 p-4">
                <Compass className="mt-0.5 h-5 w-5 shrink-0 text-[#C8A97E]" />
                <div>
                  <h3 className="text-sm font-semibold text-[#F3EFEA]">
                    Spatial × Software Fluency
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#9E9B95]">
                    Rare synthesis of architectural visualization, WebGL shaders, and production
                    full-stack SaaS architecture.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-[#14161A]/80 p-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#C8A97E]" />
                <div>
                  <h3 className="text-sm font-semibold text-[#F3EFEA]">
                    Clean IP &amp; Maintainable Code
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#9E9B95]">
                    Zero vendor lock-in. Type-safe repositories, documented infra, and full model
                    pipeline ownership on delivery.
                  </p>
                </div>
              </div>
            </div>

            {/* 4 Studio Metrics */}
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {STUDIO_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-white/[0.07] bg-[#14161A] p-4"
                >
                  <div className="font-display text-2xl font-bold text-[#DEC49E]">
                    {metric.value}
                  </div>
                  <div className="mt-1 font-mono text-[10px] leading-snug text-[#9E9B95] uppercase">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Engagement Models */}
        <div className="mt-20 border-t border-white/[0.06] pt-14">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[11px] tracking-[0.2em] text-[#C8A97E] uppercase">
                ENGAGEMENT MODELS
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#F3EFEA] sm:text-3xl">
                Structured Ways to Partner.
              </h3>
            </div>
            <p className="font-mono text-xs text-[#9E9B95]">
              FIXED-SCOPE SPRINTS • FULL BUILDS • PRODUCTION RETAINERS
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {ENGAGEMENT_MODELS.map((model) => (
              <div
                key={model.code}
                className="card-obsidian flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-[#C8A97E]">{model.code}</span>
                    <span className="rounded border border-white/10 bg-[#0B0C0E] px-2 py-0.5 text-[#9E9B95]">
                      {model.duration}
                    </span>
                  </div>
                  <h4 className="mt-3 font-display text-xl font-bold text-[#F3EFEA]">
                    {model.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#9E9B95]">{model.idealFor}</p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4">
                    {model.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-[#F3EFEA]/90">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8A97E]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectEngagement(model.title)}
                  className="mt-6 w-full cursor-pointer rounded-lg border border-[#C8A97E]/45 bg-[#0B0C0E] py-2.5 font-mono text-xs font-medium tracking-wider text-[#DEC49E] uppercase transition-colors hover:border-[#C8A97E] hover:bg-[#C8A97E] hover:text-[#0B0C0E]"
                >
                  Select {model.code}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
