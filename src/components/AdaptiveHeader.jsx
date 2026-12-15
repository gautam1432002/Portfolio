import React, { useEffect, useRef, useState } from 'react';
import { portfolioConfig } from '../data/portfolioConfig';
import AvatarImage from './AvatarImage';

const HEADER_NAV_LINKS = [
  { href: '#studio', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#track-record', label: 'Track Record' },
  { href: '#contact', label: 'Contact' },
];

/**
 * Scroll-Aware Adaptive Floating Pill Header
 * Samples [data-header-theme="light" | "dark"] at probeY=44 via requestAnimationFrame
 * and smoothly transitions pill glass, ink, borders, and CTA contrast over 0.35s.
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

  useEffect(() => {
    if (!dockPulseKey) return;
    setIsPulsing(true);
    const id = window.setTimeout(() => setIsPulsing(false), 480);
    return () => window.clearTimeout(id);
  }, [dockPulseKey]);

  useEffect(() => {
    let rafPending = false;

    const evaluateTheme = () => {
      rafPending = false;
      const probeY = 44;
      const themedSections = document.querySelectorAll('[data-header-theme]');
      let activeTheme = 'light';

      for (const sec of themedSections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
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

  const isDark = isMenuOpen || detectedTheme === 'dark';

  const scrollToTop = (e) => {
    e.preventDefault();
    if (isMenuOpen) onToggleMenu(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      ref={headerRef}
      className="fixed top-[14px] left-0 right-0 z-[100] px-[14px] pointer-events-none no-print"
    >
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto max-w-[1280px] mx-auto flex items-center justify-between gap-2 rounded-full px-2.5 py-2 backdrop-blur-[18px] transition-all duration-[350ms] ease-out ${
          isDark
            ? 'bg-[#101014]/84 text-[#F7F7F5] border border-white/15 shadow-[0_18px_44px_-14px_rgba(0,0,0,0.65)]'
            : 'bg-[#F4F4F1]/82 text-[#111113] border border-[#0E0E10]/11 shadow-[0_14px_36px_-14px_rgba(14,14,16,0.14)]'
        }`}
      >
        {/* Left: Avatar FLIP Trigger + Brand Scroll-to-Top Link */}
        <div className="flex items-center gap-2 pl-0.5 min-w-0">
          <button
            ref={avatarButtonRef}
            type="button"
            onClick={onOpenSpotlight}
            title="Click to open Gautam Verma's quick profile & links"
            aria-label="Open Gautam Verma floating profile and important links"
            aria-haspopup="dialog"
            className={`relative shrink-0 w-[38px] h-[38px] rounded-[11px] overflow-hidden bg-[#111113] flex items-center justify-center cursor-pointer transition-all duration-[350ms] hover:scale-[1.08] hover:border-[#5B6BFF] focus:outline-none ${
              isDark
                ? 'border-[1.5px] border-white/35 shadow-[0_0_0_1px_rgba(255,255,255,0.12)] hover:shadow-[0_0_0_3px_rgba(91,107,255,0.32)]'
                : 'border-[1.5px] border-[#0E0E10]/16 hover:shadow-[0_0_0_3px_rgba(91,107,255,0.24)]'
            } ${isSpotlightOpen ? 'opacity-0' : 'opacity-100'} ${
              isPulsing ? 'avatar-dock-pulse' : ''
            }`}
          >
            <AvatarImage
              sizeClass="w-[38px] h-[38px]"
              roundedClass="rounded-[10px]"
              textSizeClass="text-sm"
            />
          </button>

          <a
            href="#top"
            onClick={scrollToTop}
            className="flex flex-col leading-tight px-1.5 py-0.5 rounded-xl min-w-0"
          >
            <span
              className={`font-display font-bold text-sm sm:text-[15px] truncate transition-colors duration-[350ms] ${
                isDark ? 'text-[#F7F7F5]' : 'text-[#111113]'
              }`}
            >
              {portfolioConfig.profile.name}
            </span>
            <span
              className={`hidden sm:inline-flex items-center gap-1.5 font-mono text-[10px] truncate transition-colors duration-[350ms] ${
                isDark ? 'text-[#B4B4BE]' : 'text-[#5C5C66]'
              }`}
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
              </span>
              <span>
                {portfolioConfig.profile.status} · {portfolioConfig.profile.shortLocation}
              </span>
            </span>
          </a>
        </div>

        {/* Center Quick Nav Links (Desktop) */}
        <div className="hidden lg:flex items-center gap-1">
          {HEADER_NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`btn-roll px-3.5 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                isDark
                  ? 'text-[#D4D4DC] hover:text-white hover:bg-white/10'
                  : 'text-[#52525B] hover:text-[#111113] hover:bg-[#0E0E10]/6'
              }`}
            >
              <span className="btn-roll-mask">
                <span className="btn-roll-label">{item.label}</span>
                <span className="btn-roll-label btn-roll-label--clone" aria-hidden="true">
                  {item.label}
                </span>
              </span>
            </a>
          ))}
        </div>

        {/* Right Controls: Resume PDF CTA + Animated Menu Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className={`btn-roll px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-[350ms] ${
              isDark
                ? 'bg-[#F7F7F5] text-[#111113] hover:bg-[#5B6BFF] hover:text-white'
                : 'bg-[#111113] text-[#F7F7F5] hover:bg-[#5B6BFF] hover:text-white'
            }`}
          >
            <span className="btn-roll-mask">
              <span className="btn-roll-label">Resume PDF</span>
              <span className="btn-roll-label btn-roll-label--clone" aria-hidden="true">
                Resume PDF
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => onToggleMenu(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`btn-roll px-3.5 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-colors duration-[350ms] ${
              isDark
                ? 'bg-white/10 hover:bg-white/18 text-[#F7F7F5] border-white/16'
                : 'bg-[#0E0E10]/6 hover:bg-[#0E0E10]/12 text-[#111113] border-[#0E0E10]/10'
            }`}
          >
            <span className="flex flex-col gap-[3.5px] w-3.5" aria-hidden="true">
              <span
                className={`block h-[1.5px] w-full transition-all duration-300 ${
                  isDark ? 'bg-[#F7F7F5]' : 'bg-[#111113]'
                } ${isMenuOpen ? 'translate-y-[2.5px] rotate-45' : ''}`}
              />
              <span
                className={`block h-[1.5px] w-full transition-all duration-300 ${
                  isDark ? 'bg-[#F7F7F5]' : 'bg-[#111113]'
                } ${isMenuOpen ? '-translate-y-[2.5px] -rotate-45' : ''}`}
              />
            </span>
            <span className="btn-roll-mask hidden sm:inline-flex">
              <span className="btn-roll-label">{isMenuOpen ? 'Close' : 'Menu'}</span>
              <span className="btn-roll-label btn-roll-label--clone" aria-hidden="true">
                {isMenuOpen ? 'Close' : 'Menu'}
              </span>
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
}
