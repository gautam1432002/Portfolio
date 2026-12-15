import React, { useEffect } from 'react';
import { portfolioConfig } from '../data/portfolioConfig';
import { useISTClock } from '../utils/timeUtils';
import AvatarImage from './AvatarImage';

/**
 * Full-Screen Editorial Menu Curtain (with Clip-Path Wipe & Enlarged Portrait)
 */
export default function MenuCurtain({ isOpen, onClose, onOpenResume }) {
  const istTime = useISTClock();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const navigateToSection = (id) => {
    onClose();
    window.setTimeout(() => {
      if (id === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }, 160);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
      aria-label="Site navigation menu"
      className={`menu-curtain fixed inset-0 z-[95] bg-[#0E0E10] text-[#F7F7F5] flex flex-col justify-between pt-24 pb-8 px-5 sm:px-10 lg:px-16 overflow-y-auto no-print ${
        isOpen ? 'is-open' : ''
      }`}
    >
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 my-auto py-4">
        {/* Left Editorial Index Links */}
        <nav aria-label="Full Menu Links" className="lg:col-span-7 flex flex-col justify-center gap-1.5">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#A1A1AA] mb-3">
            Index / Navigation
          </p>

          {portfolioConfig.navSections.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => navigateToSection(sec.id)}
              className={`group flex items-baseline gap-4 py-2.5 border-b border-white/10 transition-colors text-left cursor-pointer ${
                sec.accentHover ? 'hover:border-[#10B981]' : 'hover:border-[#5B6BFF]'
              }`}
            >
              <span
                className={`font-mono text-xs text-[#A1A1AA] transition-colors ${
                  sec.accentHover ? 'group-hover:text-[#10B981]' : 'group-hover:text-[#5B6BFF]'
                }`}
              >
                {sec.num}
              </span>
              <span className="font-display text-4xl sm:text-5xl md:text-6xl font-bold group-hover:translate-x-3 transition-transform duration-300">
                {sec.label}
              </span>
              {sec.badge && (
                <span className="ml-auto font-mono text-xs px-2.5 py-1 rounded-full bg-[#5B6BFF]/20 text-[#A5B4FC] border border-[#5B6BFF]/40">
                  {sec.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Right Elevated Menu Info Card with Enlarged Profile Portrait */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <div className="relative rounded-[28px] bg-[#15151A] border border-white/12 p-6 sm:p-8 space-y-6 overflow-hidden">
            {/* Glowing Electric-Indigo Ambient Halo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -left-10 w-56 h-56 rounded-full opacity-35 blur-3xl"
              style={{
                background: 'radial-gradient(circle, #5B6BFF 0%, #22D3EE 45%, transparent 72%)',
              }}
            />

            <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="relative shrink-0">
                <div className="menu-portrait-glow relative w-[104px] h-[104px] sm:w-[120px] sm:h-[120px] rounded-[22px] overflow-hidden bg-[#1C1C24] border border-white/20 flex items-center justify-center">
                  <AvatarImage
                    sizeClass="w-full h-full"
                    roundedClass="rounded-[22px]"
                    textSizeClass="text-3xl"
                  />
                </div>
                <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#0E0E10] border border-white/15">
                  <span className="animate-ping absolute inline-flex h-2.5 w-2.5 rounded-full bg-[#10B981] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981]" />
                </span>
              </div>

              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-full bg-[#10B981]/15 text-[#34D399] border border-[#10B981]/35">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                    OPEN FOR ROLES
                  </span>
                  <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-white/8 text-[#A1A1AA]">
                    2026
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-bold text-2xl sm:text-[26px] text-white leading-tight">
                    {portfolioConfig.profile.name}
                  </h3>
                  <p className="font-mono text-xs text-[#A5B4FC] mt-0.5">
                    Software Engineer · Full-Stack
                  </p>
                </div>
              </div>
            </div>

            {/* Live Indore IST Clock */}
            <div className="pt-5 border-t border-white/10">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#A1A1AA] mb-1">
                LOCAL TIME · INDORE, INDIA (IST)
              </p>
              <p className="font-display text-3xl sm:text-4xl font-bold text-white">{istTime}</p>
            </div>

            {/* Quick Links */}
            <div className="pt-4 border-t border-white/10 space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#A1A1AA] mb-2">
                Quick Links
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={portfolioConfig.links.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-roll justify-between px-4 py-3 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-semibold text-white"
                >
                  <span className="btn-roll-mask">
                    <span className="btn-roll-label">GitHub</span>
                    <span className="btn-roll-label btn-roll-label--clone" aria-hidden="true">
                      GitHub
                    </span>
                  </span>
                  <span>↗</span>
                </a>
                <a
                  href={portfolioConfig.links.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-roll justify-between px-4 py-3 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-semibold text-white"
                >
                  <span className="btn-roll-mask">
                    <span className="btn-roll-label">LinkedIn</span>
                    <span className="btn-roll-label btn-roll-label--clone" aria-hidden="true">
                      LinkedIn
                    </span>
                  </span>
                  <span>↗</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenResume();
                  }}
                  className="btn-roll col-span-2 justify-between px-4 py-3 rounded-2xl bg-[#5B6BFF] hover:bg-[#4959EB] text-xs font-bold text-white"
                >
                  <span className="btn-roll-mask">
                    <span className="btn-roll-label">View / Print Resume PDF</span>
                    <span className="btn-roll-label btn-roll-label--clone" aria-hidden="true">
                      View / Print Resume PDF
                    </span>
                  </span>
                  <span>↓</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl w-full mx-auto pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-[#A1A1AA]">
        <span>GAUTAM VERMA — SYSTEMS THAT MOVE</span>
        <span>JAVA · SPRING BOOT · PYTHON · DJANGO · REACT</span>
      </div>
    </div>
  );
}
