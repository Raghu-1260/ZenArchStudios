import { useState } from 'react';
import { Calendar, Check, Copy, Mail, Send } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

interface ContactSectionProps {
  preselectedDiscipline?: string;
}

const DISCIPLINE_OPTIONS = [
  'Spatial 3D & Tours',
  'SaaS & AI Models',
  'Website & E-Commerce',
  'Full-Stack Web App',
  'Generative AI Video',
  '3D ArchViz Video',
];

function mapToDiscipline(input?: string): string[] {
  if (!input) return ['Spatial 3D & Tours'];
  const lower = input.toLowerCase();
  if (lower.includes('spatial') || lower.includes('3d & virtual')) return ['Spatial 3D & Tours'];
  if (lower.includes('saas') || lower.includes('ai model')) return ['SaaS & AI Models'];
  if (lower.includes('commerce') || lower.includes('flagship')) return ['Website & E-Commerce'];
  if (lower.includes('web app')) return ['Full-Stack Web App'];
  if (lower.includes('generative') || lower.includes('ai video')) return ['Generative AI Video'];
  if (lower.includes('walkthrough') || lower.includes('archviz') || lower.includes('video & 3d')) {
    return ['3D ArchViz Video'];
  }
  return ['Spatial 3D & Tours', 'SaaS & AI Models'];
}

const TIMELINES = ['Immediate (2–4 wks)', 'This Quarter', 'Flexible / Advisory'];

export function ContactSection({ preselectedDiscipline }: ContactSectionProps) {
  const { ref, visible } = useReveal();
  const [selectedDisciplines, setSelectedDisciplines] = useState<string[]>(() =>
    mapToDiscipline(preselectedDiscipline)
  );
  const [timeline, setTimeline] = useState('Immediate (2–4 wks)');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [brief, setBrief] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const toggleDiscipline = (item: string) => {
    setSelectedDisciplines((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hello@zenarchstudios.in');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative border-t border-white/[0.06] bg-[#0D0F12] py-24 sm:py-28"
    >
      <div className="bg-cad-grid pointer-events-none absolute inset-0 opacity-45" />

      <div
        ref={ref}
        className={`relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal-base ${
          visible ? 'reveal-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Studio Contact Info */}
          <div className="lg:col-span-5">
            <div className="mb-3 font-mono text-[11px] tracking-[0.22em] text-[#C8A97E] uppercase">
              // 05 — START A PROJECT
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F3EFEA] sm:text-4xl lg:text-5xl">
              Commission Your Next Spatial or AI Build.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#9E9B95] sm:text-base">
              Share your architectural files, product concept, or AI roadmap. We respond within 24
              business hours with a technical feasibility note and consultation slot.
            </p>

            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-white/[0.08] bg-[#14161A] p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#C8A97E]/30 bg-[#0B0C0E] text-[#C8A97E]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] tracking-widest text-[#9E9B95] uppercase">
                        DIRECT STUDIO DESK
                      </div>
                      <a
                        href="mailto:hello@zenarchstudios.in"
                        className="text-sm font-medium text-[#F3EFEA] hover:text-[#DEC49E]"
                      >
                        hello@zenarchstudios.in
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-[#0B0C0E] px-3 py-1.5 font-mono text-[10px] text-[#9E9B95] hover:border-[#C8A97E] hover:text-[#DEC49E]"
                  >
                    {copied ? <Check className="h-3 w-3 text-[#C8A97E]" /> : <Copy className="h-3 w-3" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#14161A] p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#C8A97E]/30 bg-[#0B0C0E] text-[#C8A97E]">
                    <Calendar className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] tracking-widest text-[#9E9B95] uppercase">
                      CONSULTATION AVAILABILITY
                    </div>
                    <p className="text-sm font-medium text-[#F3EFEA]">
                      Q4 / Q1 Engineering Slots Open (IST • EU • US Overlap)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Project Brief Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#C8A97E]/30 bg-[#14161A] p-6 shadow-2xl sm:p-8">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block font-mono text-[11px] tracking-widest text-[#C8A97E] uppercase">
                      01 // Select Disciplines
                    </label>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {DISCIPLINE_OPTIONS.map((item) => {
                        const active = selectedDisciplines.includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleDiscipline(item)}
                            className={`cursor-pointer rounded-lg border px-3 py-2 text-xs font-medium transition-all ${
                              active
                                ? 'border-[#C8A97E] bg-[#C8A97E]/18 text-[#DEC49E]'
                                : 'border-white/[0.08] bg-[#0B0C0E] text-[#9E9B95] hover:border-white/25 hover:text-[#F3EFEA]'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] tracking-widest text-[#9E9B95] uppercase">
                      02 // Target Timeline
                    </label>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {TIMELINES.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTimeline(t)}
                          className={`cursor-pointer rounded-lg border px-3 py-2 text-center font-mono text-[11px] transition-all ${
                            timeline === t
                              ? 'border-[#C8A97E] bg-[#C8A97E]/15 text-[#DEC49E]'
                              : 'border-white/[0.08] bg-[#0B0C0E] text-[#9E9B95] hover:text-[#F3EFEA]'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label htmlFor="contact-name" className="block font-mono text-[10px] tracking-widest text-[#9E9B95] uppercase">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Arjun Menon"
                        className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#0B0C0E] px-3.5 py-2.5 text-sm text-[#F3EFEA] placeholder:text-[#9E9B95]/45 focus:border-[#C8A97E] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block font-mono text-[10px] tracking-widest text-[#9E9B95] uppercase">
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="arjun@company.com"
                        className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#0B0C0E] px-3.5 py-2.5 text-sm text-[#F3EFEA] placeholder:text-[#9E9B95]/45 focus:border-[#C8A97E] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-company" className="block font-mono text-[10px] tracking-widest text-[#9E9B95] uppercase">
                        Studio / Brand
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Studio / Company"
                        className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#0B0C0E] px-3.5 py-2.5 text-sm text-[#F3EFEA] placeholder:text-[#9E9B95]/45 focus:border-[#C8A97E] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-brief" className="block font-mono text-[10px] tracking-widest text-[#9E9B95] uppercase">
                      Project Brief &amp; Spatial / AI Goals *
                    </label>
                    <textarea
                      id="contact-brief"
                      rows={4}
                      required
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder="Describe your product, CAD/BIM inputs, SaaS requirements, or film deliverables..."
                      className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#0B0C0E] px-3.5 py-2.5 text-sm text-[#F3EFEA] placeholder:text-[#9E9B95]/45 focus:border-[#C8A97E] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-lg bg-[#C8A97E] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#0B0C0E] uppercase transition-all hover:bg-[#DEC49E] hover:shadow-[0_0_28px_rgba(200,169,126,0.35)]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Transmit Project Brief</span>
                  </button>
                </form>
              ) : (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#C8A97E] bg-[#C8A97E]/15 text-[#DEC49E]">
                    <Check className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-[#F3EFEA]">
                    Brief Logged — ZenArch Desk
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-[#9E9B95]">
                    Thank you, <span className="text-[#F3EFEA]">{name}</span>. Your brief for{' '}
                    <span className="text-[#DEC49E]">
                      {selectedDisciplines.join(', ') || 'Custom Consultation'}
                    </span>{' '}
                    ({timeline}) is ready for review.
                  </p>

                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={`mailto:hello@zenarchstudios.in?subject=${encodeURIComponent(
                        `ZenArch Project Brief — ${company || name}`
                      )}&body=${encodeURIComponent(
                        `Name: ${name}\nEmail: ${email}\nCompany: ${company}\nDisciplines: ${selectedDisciplines.join(
                          ', '
                        )}\nTimeline: ${timeline}\n\nBrief:\n${brief}`
                      )}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#C8A97E] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#0B0C0E] uppercase hover:bg-[#DEC49E]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Open in Mail Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="cursor-pointer rounded-lg border border-white/10 bg-[#0B0C0E] px-5 py-2.5 text-xs font-medium text-[#9E9B95] hover:text-[#F3EFEA]"
                    >
                      Edit Brief
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
