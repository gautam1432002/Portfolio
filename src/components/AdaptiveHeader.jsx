import React, { useEffect, useRef, useState } from 'react';
import { FileText } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import AvatarImage from './AvatarImage';

/**
 * Scroll-Aware Adaptive Floating Pill Header
 * Samples [data-header-theme="light" | "dark"] beneath the pill via requestAnimationFrame
 * and transitions glass, ink, borders, and controls over 0.35s.
 */
export default function AdaptiveHeader({
  isMenuOpen,
  onToggleMenu,
  onOpenSpotlight,
  onOpenResume,
  avatarButtonRef,
  isSpotlightOpen,
  dockPulseKey,
}) {
  const [detectedTheme, setDetectedTheme] = useState('light');
  const [isPulsing, setIsPulsing] = useState(false);
  const headerRef = useRef(null);

  // Trigger subtle docking pulse when Spotlight returns avatar to header
  useEffect(() => {
    if (!dockPulseKey) return;
    setIsPulsing(true);
    const id = window.setTimeout(() => setIsPulsing(false), 600);
    return () => window.clearTimeout(id);
  }, [dockPulseKey]);

  // requestAnimationFrame-throttled section theme detection
  useEffect(() => {
    let rafPending = false;

    const evaluateTheme = () => {
      rafPending = false;
      const headerEl = headerRef.current;
      const probeY = headerEl
        ? headerEl.getBoundingClientRect().top + headerEl.getBoundingClientRect().height / 2
        : 44;

      const themedSections = document.querySelectorAll('[data-header-theme]');
      let activeTheme = 'light';

      for (const sec of themedSections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          activeTheme = sec.getAttribute('data-header-theme') || 'light';
          break;
        }
      }

      setDetectedTheme((prev) => (prev === activeTheme ? prev : activeTheme));
    };

    const scheduleCheck = () => {
      if (rafPending) return;
      rafPending = true;
      window.requestAnimationFrame(evaluateTheme);
    };

    scheduleCheck();
    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
    };
  }, []);

  const effectiveTheme = isMenuOpen ? 'dark' : detectedTheme;
  const isDark = effectiveTheme === 'dark';

  const scrollToTop = () => {
    if (isMenuOpen) onToggleMenu(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-3 sm:px-6 pointer-events-none no-print">
      <div
        ref={headerRef}
        className={`pointer-events-auto flex items-center justify-between gap-2 sm:gap-5 px-2.5 sm:px-3.5 py-2 rounded-2xl border backdrop-blur-xl transition-all duration-[350ms] ease-out shadow-lg w-full max-w-[880px] ${
          isDark
            ? 'bg-[#0B0B0E]/82 text-[#F7F7F5] border-white/15 shadow-black/45'
            : 'bg-[#F4F4F1]/82 text-[#0B0B0E] border-black/10 shadow-black/8'
        }`}
      >
        {/* Left: Avatar FLIP Trigger + Name/Status Scroll-to-Top */}
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <button
            ref={avatarButtonRef}
            type="button"
            onClick={onOpenSpotlight}
            aria-label="Open Gautam Verma Profile Spotlight"
            title="Open Profile Spotlight"
            className={`relative shrink-0 w-[38px] h-[38px] rounded-[11px] overflow-hidden border transition-all duration-[350ms] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] ${
              isDark ? 'border-white/20 hover:border-[#6366F1]' : 'border-black/15 hover:border-[#6366F1]'
            } ${isSpotlightOpen ? 'opacity-0 scale-90' : 'opacity-100 scale-100'} ${
              isPulsing ? 'animate-dock-pulse' : ''
            }`}
          >
            <AvatarImage
              sizeClass="w-[38px] h-[38px]"
              roundedClass="rounded-[10px]"
              textSizeClass="text-xs"
            />
          </button>

          <div
            className={`h-6 w-px shrink-0 transition-colors duration-[350ms] ${
              isDark ? 'bg-white/12' : 'bg-black/12'
            }`}
          />

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="text-left min-w-0 cursor-pointer group focus:outline-none"
          >
            <div className="flex items-center gap-2">
              <span className="font-display font-semibold text-sm sm:text-[15px] tracking-tight truncate">
                {portfolioConfig.profile.name}
              </span>
              <span className="hidden md:inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#10B981]/12 text-[#10B981] border border-[#10B981]/25">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                {portfolioConfig.profile.status}
              </span>
            </div>
            <div
              className={`font-mono text-[10px] sm:text-[11px] truncate transition-colors duration-[350ms] ${
                isDark ? 'text-zinc-400' : 'text-zinc-600'
              }`}
            >
              {portfolioConfig.brand.tagline} • {portfolioConfig.profile.location}
            </div>
          </button>
        </div>

        {/* Right: Resume Button + Animated Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className={`group inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono uppercase tracking-wider border transition-all duration-[350ms] cursor-pointer ${
              isDark
                ? 'border-white/15 bg-white/5 hover:bg-white/12 text-[#F7F7F5]'
                : 'border-black/12 bg-black/4 hover:bg-black/10 text-[#0B0B0E]'
            }`}
          >
            <FileText className="w-3.5 h-3.5 text-[#6366F1]" />
            <span className="btn-roll">
              <span className="btn-roll-track">
                <span className="btn-roll-item">Resume</span>
                <span className="btn-roll-item btn-roll-clone" aria-hidden="true">
                  Resume
                </span>
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => onToggleMenu(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all duration-[350ms] cursor-pointer ${
              isDark
                ? 'bg-[#F7F7F5] text-[#0B0B0E] hover:bg-[#6366F1] hover:text-white'
                : 'bg-[#0B0B0E] text-[#F7F7F5] hover:bg-[#6366F1] hover:text-white'
            }`}
          >
            <span className="btn-roll hidden sm:inline-flex">
              <span className="btn-roll-track">
                <span className="btn-roll-item">{isMenuOpen ? 'Close' : 'Menu'}</span>
                <span className="btn-roll-item btn-roll-clone" aria-hidden="true">
                  {isMenuOpen ? 'Close' : 'Menu'}
                </span>
              </span>
            </span>
            <span className="relative w-4 h-3 flex flex-col justify-between">
              <span
                className={`block h-[1.5px] w-full bg-current transition-transform duration-300 origin-center ${
                  isMenuOpen ? 'translate-y-[5px] rotate-45' : ''
                }`}
              />
              <span
                className={`block h-[1.5px] w-full bg-current transition-opacity duration-200 ${
                  isMenuOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`block h-[1.5px] w-full bg-current transition-transform duration-300 origin-center ${
                  isMenuOpen ? '-translate-y-[5.5px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
