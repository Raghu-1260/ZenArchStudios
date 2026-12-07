import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';

interface ProjectModalProps {
  open: boolean;
  initialTopic?: string;
  onClose: () => void;
  onJumpToContact: (topic: string) => void;
}

const QUICK_SCOPES = [
  'Spatial 3D & Virtual Tours',
  'SaaS Platforms & AI Models',
  'Bespoke Websites & E-Commerce',
  'Full-Stack Web Applications',
  'Generative AI Films',
  '3D Architectural Walkthroughs',
];

export function ProjectModal({
  open,
  initialTopic,
  onClose,
  onJumpToContact,
}: ProjectModalProps) {
  const [selected, setSelected] = useState(initialTopic || QUICK_SCOPES[0]);

  useEffect(() => {
    if (initialTopic) {
      setSelected(initialTopic);
    }
  }, [initialTopic, open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl border border-[#C8A97E]/45 bg-[#14161A] p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-[#0B0C0E] text-[#9E9B95] hover:border-[#C8A97E] hover:text-[#F3EFEA]"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        <span className="font-mono text-[11px] tracking-[0.2em] text-[#C8A97E] uppercase">
          ZENARCH STUDIOS // PROJECT INTAKE
        </span>
        <h3 className="mt-2 font-display text-2xl font-bold text-[#F3EFEA]">
          Start a Project Consultation
        </h3>
        <p className="mt-2 text-sm text-[#9E9B95]">
          Choose your primary discipline to pre-configure your consultation brief.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {QUICK_SCOPES.map((scope) => {
            const active = selected === scope;
            return (
              <button
                key={scope}
                type="button"
                onClick={() => setSelected(scope)}
                className={`flex cursor-pointer items-center justify-between rounded-xl border px-3.5 py-3 text-left text-xs font-medium transition-all ${
                  active
                    ? 'border-[#C8A97E] bg-[#C8A97E]/15 text-[#DEC49E]'
                    : 'border-white/[0.08] bg-[#0B0C0E] text-[#9E9B95] hover:border-white/25 hover:text-[#F3EFEA]'
                }`}
              >
                <span>{scope}</span>
                {active && <Check className="h-3.5 w-3.5 shrink-0 text-[#C8A97E]" />}
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-end gap-3 border-t border-white/[0.08] pt-5">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg border border-white/10 px-4 py-2.5 text-xs text-[#9E9B95] hover:text-[#F3EFEA]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onJumpToContact(selected);
            }}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#C8A97E] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#0B0C0E] uppercase hover:bg-[#DEC49E]"
          >
            <span>Continue to Brief</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
