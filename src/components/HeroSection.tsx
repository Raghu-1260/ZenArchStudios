import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowDownRight,
  Box,
  Cpu,
  Film,
  Globe,
  Layers,
  MoveHorizontal,
  Play,
  Sparkles,
  Video,
} from 'lucide-react';
import { HERO_DOCK_ITEMS } from '../data/studioData';
import { ServiceCategoryId } from '../types/studio';

interface HeroSectionProps {
  onExploreWork: () => void;
  onBookConsultation: () => void;
  onSelectService: (serviceId: ServiceCategoryId) => void;
}

const DOCK_ICONS: Record<string, typeof Box> = {
  'dock-spatial': Box,
  'dock-saas': Cpu,
  'dock-web': Globe,
  'dock-aivideo': Sparkles,
  'dock-3dvideo': Video,
};

export function HeroSection({
  onExploreWork,
  onBookConsultation,
  onSelectService,
}: HeroSectionProps) {
  const [sliderPos, setSliderPos] = useState(48);
  const [isDragging, setIsDragging] = useState(false);
  const [autoSweep, setAutoSweep] = useState(true);
  const [activeDockId, setActiveDockId] = useState('dock-spatial');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [wireframeImgFailed, setWireframeImgFailed] = useState(false);
  const [renderImgFailed, setRenderImgFailed] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!autoSweep || isDragging) return;
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - start) / 1000;
      const next = 50 + Math.sin(elapsed * 0.75) * 20;
      setSliderPos(next);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [autoSweep, isDragging]);

  const updateSliderFromClientX = useCallback((clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(6, Math.min(94, raw));
    setSliderPos(clamped);
  }, []);

  useEffect(() => {
    if (!isDragging) return;
    const handleMove = (e: PointerEvent) => {
      updateSliderFromClientX(e.clientX);
    };
    const handleUp = () => setIsDragging(false);

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [isDragging, updateSliderFromClientX]);

  const activeDock =
    HERO_DOCK_ITEMS.find((item) => item.id === activeDockId) ?? HERO_DOCK_ITEMS[0];

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: ny * -2.2, y: nx * 2.8 });
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0B0C0E] pt-26 pb-20 sm:pt-32 sm:pb-24"
    >
      <div className="bg-cad-grid pointer-events-none absolute inset-0 opacity-90" />
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-[540px] w-[900px] -translate-x-1/2 rounded-full opacity-35 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(200,169,126,0.22) 0%, rgba(20,22,26,0.12) 45%, transparent 75%)',
        }}
      />

      <div className="pointer-events-none mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative">
          {/* Top Coordinate Telemetry Strip */}
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] pb-4">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#C8A97E] shadow-[0_0_10px_#C8A97E]" />
              <p className="font-mono text-[11px] font-medium tracking-[0.22em] text-[#C8A97E] uppercase">
                AI CONSULTANCY • SPATIAL 3D • SAAS &amp; WEB • GENERATIVE VIDEO
              </p>
            </div>
            <div className="hidden items-center gap-5 font-mono text-[11px] text-[#9E9B95] lg:flex">
              <span>SYS.GRID // 32MM</span>
              <span className="text-white/20">|</span>
              <span>ELEV +08.40M</span>
              <span className="text-white/20">|</span>
              <span className="text-[#F3EFEA]">ZENARCHSTUDIOS.IN</span>
            </div>
          </div>

          {/* Headline & Subheadline */}
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="font-display text-4xl font-bold tracking-[-0.025em] text-[#F3EFEA] sm:text-5xl md:text-6xl lg:text-[4.1rem] lg:leading-[1.04]">
              Transforming Spatial Vision &amp; AI Into{' '}
              <span className="bg-gradient-to-r from-[#F3EFEA] via-[#DEC49E] to-[#C8A97E] bg-clip-text text-transparent">
                Digital Reality.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#9E9B95] sm:text-lg">
              An independent creative and software consultancy engineering spatial 3D experiences,
              full-stack SaaS platforms, bespoke web applications, generative AI films, and
              photorealistic 3D architectural walkthroughs.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={onExploreWork}
                className="group inline-flex cursor-pointer items-center gap-2.5 rounded-lg bg-[#C8A97E] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#0B0C0E] uppercase transition-all duration-300 hover:bg-[#DEC49E] hover:shadow-[0_0_32px_rgba(200,169,126,0.38)]"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={onBookConsultation}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-lg border border-[#C8A97E]/45 bg-[#14161A]/80 px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#F3EFEA] uppercase backdrop-blur-md transition-all duration-300 hover:border-[#C8A97E] hover:bg-[#1A1D23]"
              >
                <Layers className="h-4 w-4 text-[#C8A97E]" />
                <span>Book an AI &amp; Spatial Consultation</span>
              </button>
            </div>
          </div>

          {/* Interactive Wireframe-to-Photorealistic Render Comparison Stage */}
          <div className="mt-12 sm:mt-14">
            <div className="relative rounded-2xl border border-white/[0.09] bg-[#14161A]/90 p-2 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.85)] sm:p-3">
              {/* Top Viewport HUD Bar */}
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 px-2 py-1">
                <div className="flex items-center gap-3 font-mono text-[11px] text-[#9E9B95]">
                  <span className="inline-flex items-center gap-1.5 rounded border border-[#C8A97E]/30 bg-[#C8A97E]/10 px-2 py-0.5 text-[#DEC49E]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C8A97E]" />
                    {activeDock.passLabel}
                  </span>
                  <span className="hidden sm:inline">{activeDock.telemetry}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setAutoSweep((prev) => !prev)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded border px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase transition-colors ${
                      autoSweep
                        ? 'border-[#C8A97E]/50 bg-[#C8A97E]/15 text-[#DEC49E]'
                        : 'border-white/10 bg-[#0B0C0E]/80 text-[#9E9B95] hover:text-[#F3EFEA]'
                    }`}
                  >
                    <Play className="h-2.5 w-2.5" />
                    <span>{autoSweep ? 'Auto-Sweep On' : 'Manual Compare'}</span>
                  </button>
                  <span className="hidden rounded border border-white/10 bg-[#0B0C0E]/80 px-2.5 py-1 font-mono text-[10px] text-[#9E9B95] sm:inline">
                    SPLIT {Math.round(sliderPos)}%
                  </span>
                </div>
              </div>

              {/* Main Comparison Canvas */}
              <div
                ref={stageRef}
                role="slider"
                tabIndex={0}
                aria-label="Interactive wireframe to photorealistic render comparison slider"
                aria-valuemin={6}
                aria-valuemax={94}
                aria-valuenow={Math.round(sliderPos)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowLeft') {
                    setAutoSweep(false);
                    setSliderPos((p) => Math.max(6, p - 4));
                  } else if (e.key === 'ArrowRight') {
                    setAutoSweep(false);
                    setSliderPos((p) => Math.min(94, p + 4));
                  }
                }}
                onPointerDown={(e) => {
                  setAutoSweep(false);
                  setIsDragging(true);
                  updateSliderFromClientX(e.clientX);
                }}
                onPointerMove={handleStagePointerMove}
                onPointerLeave={() => setTilt({ x: 0, y: 0 })}
                className="relative aspect-[16/9] w-full cursor-ew-resize select-none overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B0C0E] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/60"
              >
                <div
                  className="relative h-full w-full transition-transform duration-300 ease-out"
                  style={{
                    transform: `perspective(1400px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(1.015)`,
                  }}
                >
                  {/* RIGHT / BASE LAYER: Photorealistic Architectural Render */}
                  <div className="absolute inset-0">
                    {!renderImgFailed ? (
                      <img
                        src="/images/hero-villa-render.jpg"
                        alt="Photorealistic twilight 3D architectural villa render with warm interior illumination"
                        className="h-full w-full object-cover object-center"
                        draggable={false}
                        onError={() => setRenderImgFailed(true)}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#14161A] via-[#0B0C0E] to-[#1D1812]">
                        <Film className="h-14 w-14 text-[#C8A97E]/40" />
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0C0E]/75 via-transparent to-[#0B0C0E]/30" />
                  </div>

                  {/* LEFT / CLIPPED LAYER: CAD Wireframe & Spatial Mesh */}
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                  >
                    <div className="bg-cad-fine absolute inset-0 bg-[#0B0C0E]">
                      {!wireframeImgFailed ? (
                        <img
                          src="/images/hero-villa-wireframe.jpg"
                          alt="Architectural CAD wireframe and spatial vector mesh of modern cantilevered villa"
                          className="h-full w-full object-cover object-center"
                          draggable={false}
                          onError={() => setWireframeImgFailed(true)}
                        />
                      ) : null}

                      <svg
                        viewBox="0 0 1200 675"
                        className={`pointer-events-none absolute inset-0 h-full w-full ${
                          wireframeImgFailed ? 'opacity-100' : 'opacity-40 mix-blend-screen'
                        }`}
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <g stroke="#C8A97E" strokeOpacity="0.45" strokeWidth="1">
                          <line x1="80" y1="90" x2="80" y2="585" strokeDasharray="4 4" />
                          <line x1="1120" y1="90" x2="1120" y2="585" strokeDasharray="4 4" />
                          <line x1="140" y1="120" x2="1060" y2="120" strokeOpacity="0.25" />
                          <line x1="140" y1="540" x2="1060" y2="540" strokeOpacity="0.25" />
                        </g>
                        {wireframeImgFailed && (
                          <g stroke="#C8A97E" strokeWidth="1.3">
                            <polygon points="260,220 620,145 930,225 600,305" />
                            <polygon points="260,220 260,340 600,410 600,305" />
                            <polygon points="600,305 930,225 930,360 600,410" />
                            <polygon points="340,356 340,495 620,545 620,414" />
                            <polygon points="620,414 860,370 860,490 620,545" />
                            <line x1="430" y1="265" x2="430" y2="512" strokeOpacity="0.7" />
                            <line x1="740" y1="270" x2="740" y2="518" strokeOpacity="0.7" />
                          </g>
                        )}
                        <g fill="#C8A97E" fontFamily="JetBrains Mono, monospace" fontSize="11">
                          <text x="92" y="106">+8.40M ROOF SLAB</text>
                          <text x="92" y="340">+4.20M CANTILEVER</text>
                          <text x="92" y="532">+0.00M DATUM</text>
                        </g>
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Corner Labels */}
                <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-md border border-[#C8A97E]/35 bg-[#0B0C0E]/85 px-2.5 py-1 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C8A97E]" />
                  <span className="font-mono text-[10px] tracking-widest text-[#DEC49E] uppercase">
                    01 // CAD Wireframe &amp; Mesh
                  </span>
                </div>

                <div className="pointer-events-none absolute top-4 right-4 flex items-center gap-2 rounded-md border border-white/15 bg-[#0B0C0E]/85 px-2.5 py-1 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span className="font-mono text-[10px] tracking-widest text-[#F3EFEA] uppercase">
                    02 // Photorealistic AI + 3D Render
                  </span>
                </div>

                {/* Draggable Champagne Brass Divider Line & Handle */}
                <div
                  className="pointer-events-none absolute inset-y-0 z-20 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#C8A97E]/20 via-[#DEC49E] to-[#C8A97E]/20 shadow-[0_0_22px_rgba(200,169,126,0.9)]"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#DEC49E] bg-[#0B0C0E]/90 text-[#DEC49E] shadow-[0_0_25px_rgba(200,169,126,0.55)] backdrop-blur-md">
                    <MoveHorizontal className="h-4 w-4" />
                  </div>
                </div>

                <div className="pointer-events-none absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full border border-[#C8A97E]/35 bg-[#0B0C0E]/85 px-4 py-1.5 font-mono text-[11px] tracking-wider text-[#DEC49E] backdrop-blur-md">
                  DRAG SLIDER TO INSPECT PIPELINE
                </div>
              </div>

              {/* Bottom Interactive Dock of Service Pills */}
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                {HERO_DOCK_ITEMS.map((item) => {
                  const Icon = DOCK_ICONS[item.id] ?? Box;
                  const isActive = item.id === activeDockId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveDockId(item.id);
                        onSelectService(item.serviceId);
                      }}
                      className={`group flex cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all duration-200 ${
                        isActive
                          ? 'border-[#C8A97E]/70 bg-[#C8A97E]/12 text-[#F3EFEA] shadow-[0_0_24px_rgba(200,169,126,0.16)]'
                          : 'border-white/[0.07] bg-[#0B0C0E]/75 text-[#9E9B95] hover:border-[#C8A97E]/35 hover:text-[#F3EFEA]'
                      }`}
                    >
                      <span className="truncate text-xs font-medium tracking-wide">
                        {item.label}
                      </span>
                      <Icon
                        className={`ml-2 h-4 w-4 shrink-0 transition-colors ${
                          isActive ? 'text-[#C8A97E]' : 'text-[#9E9B95] group-hover:text-[#C8A97E]'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
