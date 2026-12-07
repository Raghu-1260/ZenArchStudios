import { useState } from 'react';
import { Cpu, Terminal } from 'lucide-react';
import { PIPELINE_STAGES } from '../data/studioData';
import { useReveal } from '../hooks/useReveal';

const TECH_STACK = [
  'React 19 / TypeScript',
  'Three.js / R3F / WebGL',
  'Python / FastAPI',
  'ComfyUI / ControlNet',
  'Custom LoRA Pipelines',
  'Unreal Engine 5',
  'Blender Cycles / ACES',
  'PostgreSQL / Edge CDN',
];

export function ZenArchAISection() {
  const { ref, visible } = useReveal();
  const [activeStep, setActiveStep] = useState(0);

  const stage = PIPELINE_STAGES[activeStep];

  return (
    <section
      id="zenarch-ai"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0D0F12] py-24 sm:py-28"
    >
      <div className="bg-cad-grid pointer-events-none absolute inset-0 opacity-45" />

      <div
        ref={ref}
        className={`relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal-base ${
          visible ? 'reveal-visible' : ''
        }`}
      >
        <div className="mb-12 max-w-2xl">
          <div className="mb-3 flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-[#C8A97E] uppercase">
            <Cpu className="h-3.5 w-3.5" />
            <span>// 03 — ZENARCH AI LAB &amp; ENGINEERING PIPELINE</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#F3EFEA] sm:text-4xl lg:text-5xl">
            Deterministic AI Meets Spatial Precision.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#9E9B95] sm:text-base">
            We don&apos;t ship brittle AI wrappers. ZenArch AI pairs structural CAD/depth
            conditioning with multi-tenant software engineering so spatial fidelity never breaks in
            production.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#C8A97E]/30 bg-[#14161A] p-2.5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]">
              <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B0C0E]">
                <img
                  src="/images/zenarch-console.jpg"
                  alt="ZenArch AI spatial engineering workstation displaying holographic architectural analytics, wireframe mesh, and AI video timelines"
                  className="h-full w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0C0E]/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-md border border-[#C8A97E]/40 bg-[#0B0C0E]/85 px-3 py-1.5 backdrop-blur-md">
                  <Terminal className="h-3.5 w-3.5 text-[#C8A97E]" />
                  <span className="font-mono text-[10px] tracking-widest text-[#DEC49E] uppercase">
                    ZENARCH CORE // SPATIAL + LORA TELEMETRY
                  </span>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5 px-1 pb-1">
                {TECH_STACK.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/[0.07] bg-[#0B0C0E] px-2.5 py-1 font-mono text-[10px] text-[#9E9B95]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {PIPELINE_STAGES.map((item, idx) => {
                const isActive = idx === activeStep;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`cursor-pointer rounded-xl border p-3 text-left transition-all ${
                      isActive
                        ? 'border-[#C8A97E] bg-[#C8A97E]/15 text-[#F3EFEA]'
                        : 'border-white/[0.08] bg-[#14161A] text-[#9E9B95] hover:border-[#C8A97E]/35 hover:text-[#F3EFEA]'
                    }`}
                  >
                    <div className="font-mono text-[10px] text-[#C8A97E]">PHASE {item.step}</div>
                    <div className="mt-1 text-xs font-semibold leading-snug">{item.latency}</div>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-2xl border border-white/[0.08] bg-[#14161A] p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] tracking-[0.18em] text-[#C8A97E] uppercase">
                  {stage.subtitle}
                </span>
                <span className="rounded border border-[#C8A97E]/30 bg-[#0B0C0E] px-2 py-0.5 font-mono text-[10px] text-[#DEC49E]">
                  {stage.latency}
                </span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold text-[#F3EFEA]">
                {stage.step}. {stage.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#9E9B95]">{stage.description}</p>

              <div className="mt-6 border-t border-white/[0.07] pt-4">
                <p className="font-mono text-[10px] tracking-widest text-[#9E9B95] uppercase">
                  Phase Deliverables
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {stage.artifacts.map((artifact) => (
                    <span
                      key={artifact}
                      className="rounded-lg border border-[#C8A97E]/30 bg-[#0B0C0E] px-3 py-1.5 font-mono text-[11px] text-[#DEC49E]"
                    >
                      ✓ {artifact}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
