import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Plus, X } from 'lucide-react';
import { SERVICE_PILLARS } from '../data/studioData';
import { useReveal } from '../hooks/useReveal';
import { ServiceCategoryId, ServicePillar } from '../types/studio';

interface ServicesBentoProps {
  highlightedService: ServiceCategoryId | null;
  onStartProjectWithDiscipline: (discipline: string) => void;
}

export function ServicesBento({
  highlightedService,
  onStartProjectWithDiscipline,
}: ServicesBentoProps) {
  const { ref, visible } = useReveal();
  const [activeModal, setActiveModal] = useState<ServicePillar | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="services" className="relative border-t border-white/[0.06] bg-[#0B0C0E] py-24 sm:py-28">
      <div className="bg-cad-grid pointer-events-none absolute inset-0 opacity-50" />

      <div
        ref={ref}
        className={`relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal-base ${
          visible ? 'reveal-visible' : ''
        }`}
      >
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-[#C8A97E] uppercase">
              <span>// 01 — CONSULTANCY &amp; CAPABILITY MATRIX</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F3EFEA] sm:text-4xl lg:text-5xl">
              Six Disciplines. One Unified Engineering Studio.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9E9B95] sm:text-base">
            From real-time WebGL architectural twins and multi-tenant AI SaaS platforms to
            generative cinema and ray-traced walkthroughs—built end to end under one roof.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {SERVICE_PILLARS.map((pillar) => {
            const isHighlighted = highlightedService === pillar.id;
            const imgFailed = failedImages[pillar.id];

            return (
              <article
                key={pillar.id}
                onClick={() => setActiveModal(pillar)}
                className={`card-obsidian group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl p-5 sm:p-6 ${pillar.spanClass} ${
                  isHighlighted
                    ? 'border-[#C8A97E]/75 ring-1 ring-[#C8A97E]/45 shadow-[0_0_40px_rgba(200,169,126,0.18)]'
                    : ''
                }`}
              >
                <Plus className="pointer-events-none absolute top-3 right-3 h-3.5 w-3.5 text-[#C8A97E]/30 transition-colors group-hover:text-[#C8A97E]" />

                <div>
                  <div className="relative mb-5 aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/[0.07] bg-[#0B0C0E]">
                    {!imgFailed ? (
                      <img
                        src={pillar.image}
                        alt={pillar.title}
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [pillar.id]: true }))
                        }
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="bg-cad-fine flex h-full w-full items-center justify-center">
                        <span className="font-mono text-xs tracking-widest text-[#C8A97E]">
                          {pillar.fallbackBadge}
                        </span>
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0C0E]/85 via-transparent to-transparent" />

                    <div className="absolute bottom-3 left-3 flex items-center gap-2">
                      <span className="rounded border border-[#C8A97E]/45 bg-[#0B0C0E]/90 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-widest text-[#DEC49E] backdrop-blur-md">
                        {pillar.index} // {pillar.tag}
                      </span>
                    </div>

                    <div className="absolute top-3 left-3 hidden rounded border border-white/10 bg-[#0B0C0E]/85 px-2.5 py-0.5 font-mono text-[10px] text-[#F3EFEA] backdrop-blur-md sm:block">
                      {pillar.metrics[0].label}:{' '}
                      <span className="text-[#C8A97E]">{pillar.metrics[0].value}</span>
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-xl font-bold tracking-tight text-[#F3EFEA] transition-colors group-hover:text-[#DEC49E] sm:text-2xl">
                      {pillar.title}
                    </h3>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#0B0C0E] text-[#9E9B95] transition-all duration-300 group-hover:border-[#C8A97E] group-hover:bg-[#C8A97E] group-hover:text-[#0B0C0E]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#9E9B95]">
                    {pillar.description}
                  </p>

                  {pillar.spanClass.includes('row-span-2') && (
                    <div className="mt-5 space-y-4 border-t border-white/[0.06] pt-4">
                      <div className="grid grid-cols-2 gap-2.5">
                        {pillar.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="rounded-lg border border-white/[0.06] bg-[#0B0C0E]/80 p-3"
                          >
                            <div className="font-mono text-[9px] tracking-wider text-[#9E9B95] uppercase">
                              {m.label}
                            </div>
                            <div className="mt-0.5 font-display text-lg font-bold text-[#DEC49E]">
                              {m.value}
                            </div>
                          </div>
                        ))}
                      </div>

                      <ul className="space-y-2">
                        {pillar.capabilities.slice(0, 3).map((cap) => (
                          <li key={cap} className="flex items-start gap-2 text-xs text-[#9E9B95]">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8A97E]" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-5 border-t border-white/[0.06] pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {pillar.stack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-white/[0.08] bg-[#0B0C0E]/90 px-2 py-0.5 font-mono text-[10px] text-[#9E9B95]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono text-[10px] tracking-wider text-[#C8A97E] uppercase opacity-80 transition-opacity group-hover:opacity-100">
                      Inspect Spec →
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {activeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#C8A97E]/40 bg-[#14161A] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.9)] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-[#0B0C0E] text-[#9E9B95] hover:border-[#C8A97E] hover:text-[#F3EFEA]"
              aria-label="Close specification modal"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-mono text-[11px] tracking-[0.2em] text-[#C8A97E] uppercase">
              {activeModal.index} // {activeModal.tag}
            </span>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#F3EFEA] sm:text-3xl">
              {activeModal.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#9E9B95]">
              {activeModal.description}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {activeModal.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-white/[0.07] bg-[#0B0C0E] p-3.5"
                >
                  <p className="font-mono text-[10px] tracking-wider text-[#9E9B95] uppercase">
                    {metric.label}
                  </p>
                  <p className="mt-1 font-display text-xl font-bold text-[#DEC49E]">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <h4 className="font-mono text-[11px] tracking-widest text-[#F3EFEA] uppercase">
                Engineering Capabilities
              </h4>
              <ul className="mt-3 space-y-2.5">
                {activeModal.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2.5 text-sm text-[#9E9B95]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A97E]" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {activeModal.deliverables.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-[#C8A97E]/30 bg-[#C8A97E]/10 px-2.5 py-1 font-mono text-[11px] text-[#DEC49E]"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.08] pt-5">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="cursor-pointer rounded-lg border border-white/10 px-4 py-2.5 text-xs font-medium text-[#9E9B95] hover:text-[#F3EFEA]"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const title = activeModal.shortTitle;
                  setActiveModal(null);
                  onStartProjectWithDiscipline(title);
                }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#C8A97E] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#0B0C0E] uppercase hover:bg-[#DEC49E]"
              >
                <span>Scope {activeModal.shortTitle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
