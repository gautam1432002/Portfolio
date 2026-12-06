import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Download,
  FileText,
  Mail,
  MapPin,
  Terminal,
  X,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { portfolioConfig } from '../data/portfolioConfig';
import { useISTClock } from '../utils/timeUtils';
import AvatarImage from './AvatarImage';

/**
 * Interactive FLIP Floating Profile Spotlight
 * Flies the 38x38 header avatar from its live bounding rect into a centered
 * 148x148 levitating + 3D-tilting portrait inside an obsidian frosted card,
 * and smoothly docks it back on close.
 */
export default function ProfileSpotlight({
  isOpen,
  headerAvatarRef,
  onRequestClose,
  onCloseComplete,
  onOpenResume,
}) {
  const istTime = useISTClock();
  const [phase, setPhase] = useState('closed'); // 'closed' | 'entering' | 'open' | 'leaving'
  const [flyStyle, setFlyStyle] = useState(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [copied, setCopied] = useState(false);

  const targetPortraitRef = useRef(null);
  const cardRef = useRef(null);
  const closeTimerRef = useRef(null);

  const getHeaderRect = useCallback(() => {
    if (headerAvatarRef?.current) {
      const r = headerAvatarRef.current.getBoundingClientRect();
      return { left: r.left, top: r.top, width: r.width, height: r.height };
    }
    return { left: 24, top: 24, width: 38, height: 38 };
  }, [headerAvatarRef]);

  // Handle open FLIP transition
  useEffect(() => {
    if (!isOpen) return;

    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    const fromRect = getHeaderRect();
    setPhase('entering');
    setFlyStyle({
      left: fromRect.left,
      top: fromRect.top,
      width: fromRect.width,
      height: fromRect.height,
      borderRadius: 11,
      opacity: 1,
    });

    // Two rAFs ensure the DOM card renders so we can measure targetPortraitRef accurately
    const raf1 = window.requestAnimationFrame(() => {
      const raf2 = window.requestAnimationFrame(() => {
        const toEl = targetPortraitRef.current;
        if (toEl) {
          const toRect = toEl.getBoundingClientRect();
          setFlyStyle({
            left: toRect.left,
            top: toRect.top,
            width: toRect.width,
            height: toRect.height,
            borderRadius: 22,
            opacity: 1,
          });
        }
        closeTimerRef.current = window.setTimeout(() => {
          setPhase('open');
        }, 380);
      });
      return () => window.cancelAnimationFrame(raf2);
    });

    return () => {
      window.cancelAnimationFrame(raf1);
    };
  }, [isOpen, getHeaderRect]);

  const triggerClose = useCallback(() => {
    if (phase === 'leaving' || phase === 'closed') return;

    const fromEl = targetPortraitRef.current;
    const fromRect = fromEl
      ? fromEl.getBoundingClientRect()
      : { left: window.innerWidth / 2 - 74, top: window.innerHeight / 2 - 140, width: 148, height: 148 };

    const toRect = getHeaderRect();

    setPhase('leaving');
    setTilt({ rx: 0, ry: 0 });
    setFlyStyle({
      left: fromRect.left,
      top: fromRect.top,
      width: fromRect.width,
      height: fromRect.height,
      borderRadius: 22,
      opacity: 1,
    });

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setFlyStyle({
          left: toRect.left,
          top: toRect.top,
          width: toRect.width,
          height: toRect.height,
          borderRadius: 11,
          opacity: 1,
        });
      });
    });

    closeTimerRef.current = window.setTimeout(() => {
      setPhase('closed');
      setFlyStyle(null);
      onRequestClose();
      if (onCloseComplete) onCloseComplete();
    }, 360);
  }, [phase, getHeaderRect, onRequestClose, onCloseComplete]);

  // Escape key listener
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') triggerClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, triggerClose]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  if (!isOpen && phase === 'closed') return null;

  const handlePointerMove = (e) => {
    if (phase !== 'open' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -ny * 10,
      ry: nx * 12,
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioConfig.links.email.address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleLetsConnect = () => {
    triggerClose();
    window.setTimeout(() => {
      const contactEl = document.getElementById('contact');
      if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
    }, 380);
  };

  const showFloatingClone = phase === 'entering' || phase === 'leaving';

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Gautam Verma Profile Spotlight"
    >
      {/* Frosted dark backdrop */}
      <div
        onClick={triggerClose}
        className={`fixed inset-0 bg-[#0B0B0E]/72 backdrop-blur-md transition-opacity duration-300 ${
          phase === 'leaving' ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Flying FLIP Avatar Clone */}
      {showFloatingClone && flyStyle && (
        <div
          style={{
            position: 'fixed',
            left: `${flyStyle.left}px`,
            top: `${flyStyle.top}px`,
            width: `${flyStyle.width}px`,
            height: `${flyStyle.height}px`,
            borderRadius: `${flyStyle.borderRadius}px`,
            transition:
              'left 0.36s cubic-bezier(0.22, 1, 0.36, 1), top 0.36s cubic-bezier(0.22, 1, 0.36, 1), width 0.36s cubic-bezier(0.22, 1, 0.36, 1), height 0.36s cubic-bezier(0.22, 1, 0.36, 1), border-radius 0.36s cubic-bezier(0.22, 1, 0.36, 1)',
            zIndex: 75,
            overflow: 'hidden',
            boxShadow: '0 24px 60px rgba(99, 102, 241, 0.38)',
          }}
          className="pointer-events-none border border-[#6366F1]/50 bg-[#0B0B0E]"
        >
          <AvatarImage sizeClass="w-full h-full" roundedClass="rounded-none" textSizeClass="text-2xl" />
        </div>
      )}

      {/* Centered Frosted-Obsidian Spotlight Card */}
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
        className={`relative z-[70] w-full max-w-[460px] rounded-3xl bg-[#111116]/92 backdrop-blur-2xl border border-white/15 text-[#F7F7F5] shadow-[0_30px_90px_rgba(0,0,0,0.65)] p-6 sm:p-7 transition-all duration-300 ${
          phase === 'leaving'
            ? 'opacity-0 scale-95'
            : phase === 'entering'
            ? 'opacity-100 scale-100'
            : 'opacity-100 scale-100'
        }`}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between mb-5">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            <span>{portfolioConfig.profile.status}</span>
          </div>
          <button
            type="button"
            onClick={triggerClose}
            aria-label="Close Profile Spotlight"
            className="w-8 h-8 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 flex items-center justify-center text-zinc-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Center 148x148 Levitating + 3D Tilting Portrait */}
        <div className="flex flex-col items-center text-center">
          <div
            className="relative mb-5"
            style={{
              perspective: '900px',
            }}
          >
            {/* Ambient Indigo Halo */}
            <div className="absolute -inset-3 rounded-[28px] bg-[#6366F1]/25 blur-xl pointer-events-none" />

            <div
              ref={targetPortraitRef}
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition: 'transform 0.18s ease-out',
              }}
              className={`relative w-[148px] h-[148px] rounded-[22px] overflow-hidden border border-white/20 shadow-2xl ${
                phase === 'open' ? 'animate-spotlight-bob' : ''
              } ${showFloatingClone ? 'opacity-0' : 'opacity-100'}`}
            >
              <AvatarImage
                sizeClass="w-[148px] h-[148px]"
                roundedClass="rounded-[22px]"
                textSizeClass="text-4xl"
              />
            </div>
          </div>

          <h2 className="font-display text-2xl font-bold tracking-tight">
            {portfolioConfig.profile.name}
          </h2>
          <p className="text-sm text-zinc-300 mt-1">{portfolioConfig.profile.title}</p>

          <div className="flex items-center gap-3 mt-2.5 text-xs font-mono text-zinc-400">
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#6366F1]" />
              {portfolioConfig.profile.location}
            </span>
            <span>•</span>
            <span>
              {istTime} {portfolioConfig.profile.timezoneLabel}
            </span>
          </div>
        </div>

        {/* Social & Coding Profile Grid */}
        <div className="grid grid-cols-2 gap-2.5 mt-6">
          <a
            href={portfolioConfig.links.github.url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-xs"
          >
            <span className="inline-flex items-center gap-2 font-medium">
              <GithubIcon className="w-4 h-4 text-[#6366F1]" />
              GitHub
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
          </a>

          <a
            href={portfolioConfig.links.linkedin.url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-xs"
          >
            <span className="inline-flex items-center gap-2 font-medium">
              <LinkedinIcon className="w-4 h-4 text-[#6366F1]" />
              LinkedIn
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
          </a>

          <a
            href={portfolioConfig.links.geeksforgeeks.url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-xs"
          >
            <span className="inline-flex items-center gap-2 font-medium">
              <Code2 className="w-4 h-4 text-[#10B981]" />
              GeeksforGeeks
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
          </a>

          <a
            href={portfolioConfig.links.hackerrank.url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-xs"
          >
            <span className="inline-flex items-center gap-2 font-medium">
              <Terminal className="w-4 h-4 text-[#10B981]" />
              HackerRank
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
          </a>
        </div>

        {/* One-Click Copy Email + Resume PDF + Let's Connect */}
        <div className="mt-3 space-y-2.5">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-xs cursor-pointer"
          >
            <span className="inline-flex items-center gap-2 font-mono text-zinc-200 truncate">
              <Mail className="w-4 h-4 text-[#6366F1] shrink-0" />
              {portfolioConfig.links.email.address}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#10B981] shrink-0">
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-zinc-400" />
                  Copy
                </>
              )}
            </span>
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                triggerClose();
                window.setTimeout(() => onOpenResume(), 380);
              }}
              className="flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/8 hover:bg-white/15 border border-white/15 text-xs font-medium transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-[#6366F1]" />
              View Resume
            </button>

            <a
              href={portfolioConfig.profile.resumePdfPath}
              download={portfolioConfig.profile.resumeFileName}
              className="flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/8 hover:bg-white/15 border border-white/15 text-xs font-medium transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[#10B981]" />
              Download PDF
            </a>
          </div>

          <button
            type="button"
            onClick={handleLetsConnect}
            className="w-full py-3 rounded-xl bg-[#6366F1] hover:bg-[#5254E8] text-white text-xs font-mono uppercase tracking-wider font-semibold transition-colors cursor-pointer"
          >
            Let&apos;s Connect →
          </button>
        </div>
      </div>
    </div>
  );
}
