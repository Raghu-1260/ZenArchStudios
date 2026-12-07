import { useState } from 'react';
import { ArrowUpRight, Archive, ExternalLink, Layers, X } from 'lucide-react';
import { CASE_STUDIES, COMPLETED_CLIENT_PROJECTS } from '../data/studioData';
import { useReveal } from '../hooks/useReveal';
import { CaseStudy } from '../types/studio';

interface SelectedWorkProps {
  onStartProjectWithDiscipline: (discipline: string) => void;
}

type WorkTab = 'All' | CaseStudy['category'] | 'Previous Projects';

const FILTERS: Array<Exclude<WorkTab, 'Previous Projects'>> = [
  'All',
  'Spatial 3D',
  'SaaS & AI',
  'Web Apps',
  'Video & 3D',
];

export function SelectedWork({ onStartProjectWithDiscipline }: SelectedWorkProps) {
  const { ref, visible } = useReveal();
  const [filter, setFilter] = useState<WorkTab>('All');
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  const isArchiveView = filter === 'Previous Projects';
  const filtered = isArchiveView
    ? COMPLETED_CLIENT_PROJECTS
    : filter === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === filter);

  return (
    <section id="work" className="relative border-t border-white/[0.06] bg-[#0B0C0E] py-24 sm:py-28">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal-base ${
          visible ? 'reveal-visible' : ''
        }`}
      >
        {/* Header & Filter Pills */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 font-mono text-[11px] tracking-[0.22em] text-[#C8A97E] uppercase">
              // 02 — SELECTED WORK &amp; CASE STUDIES
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F3EFEA] sm:text-4xl lg:text-5xl">
              Engineered for High-Stakes Launches.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects by category">
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`cursor-pointer rounded-lg border px-3.5 py-2 font-mono text-xs transition-all ${
                    active
                      ? 'border-[#C8A97E] bg-[#C8A97E]/15 text-[#DEC49E]'
                      : 'border-white/[0.08] bg-[#14161A] text-[#9E9B95] hover:border-[#C8A97E]/35 hover:text-[#F3EFEA]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}

            <span className="mx-1 hidden h-5 w-px bg-white/10 sm:inline-block" aria-hidden="true" />

            <button
              type="button"
              role="tab"
              aria-selected={isArchiveView}
              onClick={() => setFilter('Previous Projects')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 py-2 font-mono text-xs transition-all ${
                isArchiveView
                  ? 'border-[#C8A97E] bg-[#C8A97E] text-[#0B0C0E] font-semibold'
                  : 'border-[#C8A97E]/35 bg-[#14161A] text-[#DEC49E] hover:border-[#C8A97E]'
              }`}
            >
              <Archive className="h-3.5 w-3.5" />
              <span>Previous Projects</span>
            </button>
          </div>
        </div>

        {isArchiveView && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#C8A97E]/30 bg-[#14161A]/90 px-4 py-3">
            <div className="font-mono text-xs text-[#DEC49E]">
              COMPLETED PROJECTS ARCHIVE — Select any previous build below to inspect or launch the live deployment.
            </div>
            <button
              type="button"
              onClick={() => setFilter('All')}
              className="cursor-pointer font-mono text-[11px] text-[#9E9B95] underline-offset-4 hover:text-[#F3EFEA] hover:underline"
            >
              ← Back to Selected Work
            </button>
          </div>
        )}

        {/* Case Study Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((study) => (
            <article
              key={study.id}
              onClick={() => setSelectedCase(study)}
              className="card-obsidian group flex cursor-pointer flex-col overflow-hidden rounded-2xl"
            >
              <div className="relative aspect-[16/9] overflow-hidden border-b border-white/[0.06] bg-[#14161A]">
                <img
                  src={study.image}
                  alt={study.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0C0E] via-[#0B0C0E]/20 to-transparent" />

                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="rounded border border-[#C8A97E]/45 bg-[#0B0C0E]/85 px-2.5 py-1 font-mono text-[10px] tracking-widest text-[#DEC49E] backdrop-blur-md">
                    {study.code} • {study.category.toUpperCase()}
                  </span>
                  {study.liveUrl && (
                    <span className="inline-flex items-center gap-1 rounded border border-emerald-400/35 bg-[#0B0C0E]/85 px-2 py-1 font-mono text-[9.5px] tracking-wider text-emerald-300 uppercase backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      LIVE
                    </span>
                  )}
                </div>

                <div className="absolute right-4 bottom-4 rounded-lg border border-white/10 bg-[#0B0C0E]/90 px-3 py-1.5 text-right backdrop-blur-md">
                  <div className="font-display text-lg font-bold text-[#C8A97E]">
                    {study.impactMetric}
                  </div>
                  <div className="font-mono text-[9px] tracking-wider text-[#9E9B95] uppercase">
                    {study.impactLabel}
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#9E9B95]">
                    <span>{study.client}</span>
                    <span>{study.year}</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#F3EFEA] transition-colors group-hover:text-[#DEC49E]">
                    {study.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9E9B95]">{study.summary}</p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {study.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-white/[0.08] bg-[#0B0C0E] px-2 py-0.5 font-mono text-[10px] text-[#9E9B95]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-3">
                    {study.liveUrl && (
                      <a
                        href={study.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 rounded-md border border-[#C8A97E]/45 bg-[#C8A97E]/12 px-2.5 py-1 font-mono text-[10px] font-medium text-[#DEC49E] transition-colors hover:bg-[#C8A97E] hover:text-[#0B0C0E]"
                      >
                        <span>{study.liveLabel ?? 'Live Site'}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#C8A97E]">
                      Case Dossier <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Dossier Modal */}
      {selectedCase && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setSelectedCase(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#C8A97E]/40 bg-[#14161A] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCase(null)}
              className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-[#0B0C0E] text-[#9E9B95] hover:border-[#C8A97E] hover:text-[#F3EFEA]"
              aria-label="Close case study"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-mono text-[11px] tracking-[0.2em] text-[#C8A97E] uppercase">
              {selectedCase.code} // {selectedCase.client} ({selectedCase.year})
            </span>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#F3EFEA]">
              {selectedCase.title}
            </h3>

            <div className="mt-4 overflow-hidden rounded-xl border border-white/10">
              <img
                src={selectedCase.image}
                alt={selectedCase.title}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/[0.07] bg-[#0B0C0E] p-4">
                <p className="font-mono text-[10px] tracking-widest text-[#C8A97E] uppercase">
                  Technical Challenge
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#9E9B95]">
                  {selectedCase.challenge}
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-[#0B0C0E] p-4">
                <p className="font-mono text-[10px] tracking-widest text-[#C8A97E] uppercase">
                  ZenArch Architecture
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#9E9B95]">
                  {selectedCase.solution}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
              <div className="flex items-center gap-3">
                <Layers className="h-5 w-5 text-[#C8A97E]" />
                <div>
                  <div className="font-display text-lg font-bold text-[#F3EFEA]">
                    {selectedCase.impactMetric}
                  </div>
                  <div className="font-mono text-[10px] text-[#9E9B95] uppercase">
                    {selectedCase.impactLabel}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {selectedCase.liveUrl && (
                  <a
                    href={selectedCase.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#C8A97E]/50 bg-[#0B0C0E] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#DEC49E] uppercase transition-colors hover:border-[#C8A97E] hover:bg-[#C8A97E]/15"
                  >
                    <span>{selectedCase.liveLabel ?? 'Launch Live Site'}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    const cat = selectedCase.category;
                    setSelectedCase(null);
                    onStartProjectWithDiscipline(cat);
                  }}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#C8A97E] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#0B0C0E] uppercase hover:bg-[#DEC49E]"
                >
                  <span>Build Something Similar</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
