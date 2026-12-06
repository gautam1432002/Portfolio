import React, { useEffect } from 'react';
import { ArrowUpRight, FileText, Mail, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { portfolioConfig } from '../data/portfolioConfig';
import { useISTClock } from '../utils/timeUtils';
import AvatarImage from './AvatarImage';

/**
 * Full-Screen Editorial Menu Curtain
 * Left: kinetic oversized section links with dual-label .btn-roll hover animation.
 * Right: dark-glass info card with 120x120 portrait, ambient indigo halo, emerald dot,
 * live Indore IST clock, and quick action links.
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
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }, 180);
  };

  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-40 bg-[#0B0B0E]/96 backdrop-blur-2xl text-[#F7F7F5] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-y-auto no-print ${
        isOpen
          ? 'opacity-100 pointer-events-auto translate-y-0'
          : 'opacity-0 pointer-events-none -translate-y-4'
      }`}
    >
      <div className="min-h-full max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column: Kinetic Oversized Section Links */}
        <nav aria-label="Primary Sections" className="lg:col-span-7 flex flex-col gap-3 sm:gap-4">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
            INDEX // NAVIGATION
          </div>

          {portfolioConfig.navSections.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => navigateToSection(sec.id)}
              className="group flex items-baseline justify-between border-b border-white/10 pb-3 sm:pb-4 text-left cursor-pointer hover:border-[#6366F1]/60 transition-colors"
            >
              <div className="flex items-baseline gap-4 sm:gap-6">
                <span className="font-mono text-xs sm:text-sm text-[#6366F1]">{sec.index}</span>
                <span className="btn-roll font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight">
                  <span className="btn-roll-track">
                    <span className="btn-roll-item">{sec.label}</span>
                    <span className="btn-roll-item btn-roll-clone text-[#6366F1]" aria-hidden="true">
                      {sec.label}
                    </span>
                  </span>
                </span>
              </div>
              <span className="hidden sm:inline-block font-mono text-xs text-zinc-400 group-hover:text-zinc-200 transition-colors">
                {sec.subtitle}
              </span>
            </button>
          ))}
        </nav>

        {/* Right Column: Dark Glass Profile Card */}
        <div className="lg:col-span-5">
          <div className="relative rounded-3xl bg-[#14141B]/90 border border-white/12 p-6 sm:p-8 shadow-2xl overflow-hidden">
            {/* Ambient Indigo Halo */}
            <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-[#6366F1]/25 blur-3xl pointer-events-none" />

            <div className="relative flex items-center gap-5">
              <div className="relative shrink-0">
                <div className="absolute -inset-2 rounded-2xl bg-[#6366F1]/30 blur-lg pointer-events-none" />
                <div className="relative w-[120px] h-[120px] rounded-2xl overflow-hidden border border-white/20">
                  <AvatarImage
                    sizeClass="w-[120px] h-[120px]"
                    roundedClass="rounded-2xl"
                    textSizeClass="text-3xl"
                  />
                </div>
                <span
                  title={portfolioConfig.profile.status}
                  className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#10B981] border-2 border-[#14141B] animate-pulse"
                />
              </div>

              <div className="min-w-0">
                <div className="font-mono text-[11px] uppercase tracking-widest text-[#10B981]">
                  {portfolioConfig.profile.status}
                </div>
                <h3 className="font-display text-2xl font-bold mt-1">
                  {portfolioConfig.profile.name}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                  {portfolioConfig.profile.title}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-2 gap-4 font-mono text-xs">
              <div>
                <div className="text-zinc-500 uppercase text-[10px]">Location</div>
                <div className="mt-1 flex items-center gap-1.5 text-zinc-200">
                  <MapPin className="w-3.5 h-3.5 text-[#6366F1]" />
                  {portfolioConfig.profile.location}
                </div>
              </div>
              <div>
                <div className="text-zinc-500 uppercase text-[10px]">Local Time</div>
                <div className="mt-1 text-zinc-200">
                  {istTime} {portfolioConfig.profile.timezoneLabel}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href={portfolioConfig.links.github.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/6 hover:bg-white/12 border border-white/10 text-xs font-mono transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5 text-[#6366F1]" />
                GitHub
                <ArrowUpRight className="w-3 h-3 text-zinc-400" />
              </a>
              <a
                href={portfolioConfig.links.linkedin.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/6 hover:bg-white/12 border border-white/10 text-xs font-mono transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5 text-[#6366F1]" />
                LinkedIn
                <ArrowUpRight className="w-3 h-3 text-zinc-400" />
              </a>
              <a
                href={portfolioConfig.links.email.mailto}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/6 hover:bg-white/12 border border-white/10 text-xs font-mono transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#10B981]" />
                Email
              </a>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenResume();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#6366F1] hover:bg-[#5254E8] text-white text-xs font-mono transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                Resume ATS
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
