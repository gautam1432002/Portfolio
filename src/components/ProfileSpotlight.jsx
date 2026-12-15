import React, { useCallback, useEffect, useRef, useState } from 'react';
import { portfolioConfig } from '../data/portfolioConfig';
import AvatarImage from './AvatarImage';

/**
 * Interactive FLIP Floating Profile Spotlight
 * Uses Web Animations API FLIP inverse-transform flight between the header's 38x38 avatar
 * and the centered 148x148 levitating + 3D-tilting portrait card, with docking pulse on close.
 */
export default function ProfileSpotlight({
  isOpen,
  headerAvatarRef,
  onRequestClose,
  onCloseComplete,
  onOpenResume,
  onNotify,
}) {
  const [renderOverlay, setRenderOverlay] = useState(false);
  const [isFullyOpen, setIsFullyOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const overlayRef = useRef(null);
  const cardRef = useRef(null);
  const slotRef = useRef(null);
  const flyCloneRef = useRef(null);
  const busyRef = useRef(false);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const getHeaderRect = useCallback(() => {
    if (headerAvatarRef?.current) {
      const r = headerAvatarRef.current.getBoundingClientRect();
      return { left: r.left, top: r.top, width: r.width, height: r.height };
    }
    return { left: 24, top: 24, width: 38, height: 38 };
  }, [headerAvatarRef]);

  // Open FLIP Sequence
  useEffect(() => {
    if (!isOpen) return;
    setRenderOverlay(true);
    setIsFullyOpen(false);
    busyRef.current = true;

    const raf1 = window.requestAnimationFrame(() => {
      const overlay = overlayRef.current;
      const card = cardRef.current;
      const slot = slotRef.current;
      const clone = flyCloneRef.current;
      if (!overlay || !card || !slot) {
        busyRef.current = false;
        return;
      }

      const startRect = getHeaderRect();
      overlay.style.opacity = '0';
      card.style.opacity = '0';
      card.style.transform = 'scale(0.92) translateY(18px)';
      slot.style.opacity = '0';

      const endRect = slot.getBoundingClientRect();

      if (reducedMotion || !clone || typeof clone.animate !== 'function') {
        overlay.style.opacity = '1';
        card.style.opacity = '1';
        card.style.transform = 'none';
        slot.style.opacity = '1';
        setIsFullyOpen(true);
        busyRef.current = false;
        return;
      }

      clone.style.display = 'block';
      clone.style.left = `${endRect.left}px`;
      clone.style.top = `${endRect.top}px`;
      clone.style.width = `${endRect.width}px`;
      clone.style.height = `${endRect.height}px`;
      clone.style.borderRadius = '26px';

      const dx = startRect.left + startRect.width / 2 - (endRect.left + endRect.width / 2);
      const dy = startRect.top + startRect.height / 2 - (endRect.top + endRect.height / 2);
      const sx = startRect.width / Math.max(endRect.width, 1);
      const sy = startRect.height / Math.max(endRect.height, 1);

      window.requestAnimationFrame(() => {
        overlay.style.opacity = '1';
        window.setTimeout(() => {
          if (cardRef.current) {
            cardRef.current.style.opacity = '1';
            cardRef.current.style.transform = 'scale(1) translateY(0px)';
          }
        }, 110);
      });

      const anim = clone.animate(
        [
          { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`, borderRadius: '11px' },
          { transform: 'translate(0px, 0px) scale(1, 1)', borderRadius: '26px' },
        ],
        { duration: 520, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
      );

      anim.onfinish = () => {
        if (slotRef.current) slotRef.current.style.opacity = '1';
        if (flyCloneRef.current) flyCloneRef.current.style.display = 'none';
        anim.cancel();
        setIsFullyOpen(true);
        busyRef.current = false;
      };
    });

    return () => window.cancelAnimationFrame(raf1);
  }, [isOpen, getHeaderRect, reducedMotion]);

  const triggerClose = useCallback(
    (afterClose) => {
      if (busyRef.current || !renderOverlay) return;
      busyRef.current = true;
      setIsFullyOpen(false);
      setTilt({ rx: 0, ry: 0 });

      const overlay = overlayRef.current;
      const card = cardRef.current;
      const slot = slotRef.current;
      const clone = flyCloneRef.current;

      if (reducedMotion || !clone || !slot || !overlay || !card || typeof clone.animate !== 'function') {
        setRenderOverlay(false);
        busyRef.current = false;
        onRequestClose();
        if (onCloseComplete) onCloseComplete();
        if (typeof afterClose === 'function') afterClose();
        return;
      }

      const fromRect = slot.getBoundingClientRect();
      const toRect = getHeaderRect();

      slot.style.opacity = '0';
      card.style.opacity = '0';
      card.style.transform = 'scale(0.94) translateY(10px)';
      overlay.style.opacity = '0';

      clone.style.display = 'block';
      clone.style.left = `${fromRect.left}px`;
      clone.style.top = `${fromRect.top}px`;
      clone.style.width = `${fromRect.width}px`;
      clone.style.height = `${fromRect.height}px`;
      clone.style.borderRadius = '26px';

      const dx = toRect.left + toRect.width / 2 - (fromRect.left + fromRect.width / 2);
      const dy = toRect.top + toRect.height / 2 - (fromRect.top + fromRect.height / 2);
      const sx = toRect.width / Math.max(fromRect.width, 1);
      const sy = toRect.height / Math.max(fromRect.height, 1);

      const anim = clone.animate(
        [
          { transform: 'translate(0px, 0px) scale(1, 1)', borderRadius: '26px' },
          { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`, borderRadius: '11px' },
        ],
        { duration: 460, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
      );

      anim.onfinish = () => {
        if (flyCloneRef.current) flyCloneRef.current.style.display = 'none';
        anim.cancel();
        setRenderOverlay(false);
        busyRef.current = false;
        onRequestClose();
        if (onCloseComplete) onCloseComplete();
        if (typeof afterClose === 'function') afterClose();
      };
    },
    [renderOverlay, reducedMotion, getHeaderRect, onRequestClose, onCloseComplete]
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') triggerClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, triggerClose]);

  if (!renderOverlay && !isOpen) return null;

  const handleMouseMove = (e) => {
    if (!isFullyOpen || busyRef.current || !cardRef.current || reducedMotion) return;
    const r = cardRef.current.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
    const ny = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
    setTilt({ rx: Number((-ny * 5).toFixed(2)), ry: Number((nx * 5).toFixed(2)) });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioConfig.links.email.address);
    } catch {
      // Fallback textarea copy
      const ta = document.createElement('textarea');
      ta.value = portfolioConfig.links.email.address;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch {}
      document.body.removeChild(ta);
    }
    setCopied(true);
    if (onNotify) onNotify(`Copied ${portfolioConfig.links.email.address} to clipboard`, '#10B981');
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <>
      {/* Flying FLIP Avatar Clone */}
      <div
        ref={flyCloneRef}
        style={{
          display: 'none',
          position: 'fixed',
          zIndex: 155,
          pointerEvents: 'none',
          overflow: 'hidden',
          background: '#111113',
          border: '2px solid rgba(255, 255, 255, 0.32)',
          boxShadow: '0 24px 58px -12px rgba(91, 107, 255, 0.58), 0 0 0 4px rgba(91, 107, 255, 0.2)',
        }}
        aria-hidden="true"
      >
        <AvatarImage sizeClass="w-full h-full" roundedClass="rounded-none" textSizeClass="text-2xl" />
      </div>

      {/* Spotlight Overlay */}
      <div
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="spotlight-name"
        onClick={(e) => {
          if (e.target === overlayRef.current) triggerClose();
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        style={{
          background: 'rgba(8, 8, 12, 0.72)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          perspective: '1000px',
          transition: 'opacity 0.35s ease',
        }}
        className="fixed inset-0 z-[140] p-4 sm:p-6 flex items-center justify-center overflow-y-auto no-print"
      >
        <div
          ref={cardRef}
          style={{
            background:
              'linear-gradient(155deg, rgba(22, 22, 30, 0.95) 0%, rgba(12, 12, 16, 0.97) 100%)',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            boxShadow:
              '0 38px 90px -20px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(91, 107, 255, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
            transformStyle: 'preserve-3d',
            transition: 'opacity 0.32s ease, transform 0.22s ease-out',
            transform: isFullyOpen
              ? `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
              : undefined,
          }}
          className="relative w-full max-w-[445px] rounded-[32px] p-6 sm:p-7 text-[#F7F7F5] my-auto overflow-hidden"
        >
          {/* Ambient Halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full opacity-30 blur-3xl"
            style={{
              background: 'radial-gradient(circle, #5B6BFF 0%, #22D3EE 45%, transparent 72%)',
            }}
          />

          {/* Close Cross */}
          <button
            type="button"
            onClick={() => triggerClose()}
            aria-label="Close profile spotlight"
            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/10 hover:bg-white hover:text-[#111113] border border-white/15 flex items-center justify-center text-sm font-bold text-white transition-all cursor-pointer"
          >
            ✕
          </button>

          <div className="relative z-10 flex flex-col items-center text-center pt-1">
            {/* 148x148 Centerpiece Portrait Slot */}
            <div className="relative mb-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 rounded-[30px] opacity-55 blur-md"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(91,107,255,0.6), rgba(34,211,238,0.45), rgba(16,185,129,0.35))',
                }}
              />

              <div
                ref={slotRef}
                className={`relative w-[136px] h-[136px] sm:w-[148px] sm:h-[148px] rounded-[26px] overflow-hidden bg-[#181820] border-2 border-white/25 shadow-2xl flex items-center justify-center ${
                  isFullyOpen ? 'portrait-levitate' : ''
                }`}
              >
                <AvatarImage
                  sizeClass="w-full h-full"
                  roundedClass="rounded-[24px]"
                  textSizeClass="text-4xl"
                />
              </div>

              {/* Bottom Availability Pill */}
              <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0E0E10]/95 border border-[#10B981]/45 font-mono text-[10px] uppercase tracking-wider text-[#34D399] whitespace-nowrap shadow-lg">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
                </span>
                {portfolioConfig.profile.status}
              </span>
            </div>

            <h3 id="spotlight-name" className="font-display font-bold text-2xl sm:text-[26px] text-white mt-1">
              {portfolioConfig.profile.name}
            </h3>
            <p className="font-mono text-xs text-[#22D3EE] mt-0.5">
              Software Engineer · Full-Stack &amp; Backend
            </p>
            <p className="font-mono text-[11px] text-[#A1A1AA] mt-1">
              Indore, India · B.Tech CSE 2026 (7.51 CGPA)
            </p>

            {/* Important Links Grid */}
            <div className="w-full mt-5 pt-5 border-t border-white/10 text-left">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA] mb-2.5 px-1">
                Important Links
              </p>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={portfolioConfig.links.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 p-3 rounded-2xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 hover:border-[#5B6BFF]/60 transition-all"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white">GitHub</p>
                    <p className="font-mono text-[10px] text-[#A1A1AA] truncate">
                      {portfolioConfig.links.github.handle}
                    </p>
                  </div>
                  <span className="text-xs text-[#A5B4FC]">↗</span>
                </a>

                <a
                  href={portfolioConfig.links.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 p-3 rounded-2xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 hover:border-[#22D3EE]/60 transition-all"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white">LinkedIn</p>
                    <p className="font-mono text-[10px] text-[#A1A1AA] truncate">
                      {portfolioConfig.links.linkedin.handle}
                    </p>
                  </div>
                  <span className="text-xs text-[#22D3EE]">↗</span>
                </a>

                <a
                  href={portfolioConfig.links.geeksforgeeks.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 p-3 rounded-2xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 hover:border-[#10B981]/60 transition-all"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white">GeeksforGeeks</p>
                    <p className="font-mono text-[10px] text-[#34D399] truncate">
                      {portfolioConfig.links.geeksforgeeks.handle}
                    </p>
                  </div>
                  <span className="text-xs text-[#34D399]">↗</span>
                </a>

                <a
                  href={portfolioConfig.links.hackerrank.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 p-3 rounded-2xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 hover:border-[#22D3EE]/60 transition-all"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white">HackerRank</p>
                    <p className="font-mono text-[10px] text-[#22D3EE] truncate">
                      {portfolioConfig.links.hackerrank.handle}
                    </p>
                  </div>
                  <span className="text-xs text-[#22D3EE]">↗</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="text-left flex items-center justify-between gap-2 p-3 rounded-2xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 hover:border-[#10B981]/60 transition-all cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white">
                      {copied ? 'Copied ✓' : 'Copy Email'}
                    </p>
                    <p className="font-mono text-[10px] text-[#A1A1AA] truncate">
                      {portfolioConfig.links.email.address}
                    </p>
                  </div>
                  <span className="text-xs text-[#34D399] shrink-0">⎘</span>
                </button>

                <button
                  type="button"
                  onClick={() => triggerClose(() => onOpenResume())}
                  className="text-left flex items-center justify-between gap-2 p-3 rounded-2xl bg-[#5B6BFF]/20 hover:bg-[#5B6BFF]/35 border border-[#5B6BFF]/45 transition-all cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white">Resume PDF</p>
                    <p className="font-mono text-[10px] text-[#C7D2FE] truncate">ATS Print View</p>
                  </div>
                  <span className="text-xs text-[#C7D2FE] shrink-0">↓</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  triggerClose(() => {
                    const el = document.getElementById('contact');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  })
                }
                className="btn-roll mt-3 w-full py-3.5 px-5 rounded-full bg-[#F7F7F5] hover:bg-[#5B6BFF] text-[#111113] hover:text-white text-xs sm:text-sm font-bold shadow-lg"
              >
                <span className="btn-roll-mask">
                  <span className="btn-roll-label">Let&apos;s Connect</span>
                  <span className="btn-roll-label btn-roll-label--clone" aria-hidden="true">
                    Let&apos;s Connect
                  </span>
                </span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
