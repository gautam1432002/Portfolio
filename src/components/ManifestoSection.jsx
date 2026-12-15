import React, { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioConfig } from '../data/portfolioConfig';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-Scrubbed Manifesto Section ("01 / ABOUT ME") + Dual-Stroke SVG Wave Divider
 */
export default function ManifestoSection() {
  const sectionRef = useRef(null);
  const words = useMemo(() => portfolioConfig.manifesto.text.trim().split(/\s+/), []);

  useEffect(() => {
    const reducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const wordEls = gsap.utils.toArray('.manifesto-word');
      if (wordEls.length) {
        gsap.fromTo(
          wordEls,
          { color: '#C6C6C0' },
          {
            color: '#111113',
            stagger: 0.06,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 76%',
              end: 'bottom 60%',
              scrub: 0.5,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      data-header-theme="light"
      className="relative pt-20 sm:pt-28 bg-[#F4F4F1] border-t border-black/10"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24">
        <div className="flex items-center gap-3 mb-7">
          <span className="w-2.5 h-2.5 rounded-full bg-[#5B6BFF]" />
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#5C5C66]">
            {portfolioConfig.manifesto.eyebrow}
          </span>
        </div>

        <p className="font-display font-bold text-[#111113] text-[clamp(1.65rem,3.8vw,3.35rem)] leading-[1.2] tracking-[-0.03em]">
          {words.map((word, idx) => (
            <span key={idx} className="manifesto-word inline-block">
              {word}
              {idx < words.length - 1 ? '\u00A0' : ''}
            </span>
          ))}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-2.5">
          {portfolioConfig.manifesto.pills.map((pill) => (
            <span
              key={pill.label}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-black/10 text-xs sm:text-sm font-semibold text-[#111113]"
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: pill.dot }} />
              {pill.label}
            </span>
          ))}
        </div>
      </div>

      {/* Crisp Dual-Stroke SVG Wave Transition into Dark Obsidian Studio */}
      <div className="w-full overflow-hidden leading-none bg-[#F4F4F1]" aria-hidden="true">
        <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="w-full h-14 sm:h-20 block">
          <path
            d="M0,52 C320,98 620,10 920,56 C1160,92 1320,32 1440,52 L1440,100 L0,100 Z"
            fill="#0E0E10"
          />
          <path
            d="M0,45 C320,90 620,4 920,49 C1160,85 1320,25 1440,45"
            fill="none"
            stroke="#5B6BFF"
            strokeOpacity="0.45"
            strokeWidth="2"
          />
        </svg>
      </div>
    </section>
  );
}
