import React, { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioConfig } from '../data/portfolioConfig';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-Scrubbed Manifesto Section + Animated SVG Wave Transition
 * Highlights About Me engineering narrative word-by-word via GSAP ScrollTrigger
 * while maintaining high baseline legibility (no opacity: 0 trap).
 */
export default function ManifestoSection() {
  const sectionRef = useRef(null);
  const wavePathRef = useRef(null);

  const paragraphsAsWords = useMemo(() => {
    return portfolioConfig.manifesto.paragraphs.map((para) => para.split(' '));
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray('.manifesto-word');
      if (words.length) {
        gsap.fromTo(
          words,
          { color: 'rgba(11, 11, 14, 0.24)' },
          {
            color: '#0B0B0E',
            stagger: 0.04,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 72%',
              end: 'bottom 58%',
              scrub: 0.6,
            },
          }
        );
      }

      if (wavePathRef.current) {
        gsap.fromTo(
          wavePathRef.current,
          {
            attr: {
              d: 'M0,64 C280,124 540,12 860,74 C1120,122 1300,32 1440,68 L1440,160 L0,160 Z',
            },
          },
          {
            attr: {
              d: 'M0,88 C320,16 620,132 940,56 C1180,4 1330,96 1440,52 L1440,160 L0,160 Z',
            },
            ease: 'none',
            scrollTrigger: {
              trigger: wavePathRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      data-header-theme="light"
      className="relative bg-[#F4F4F1] text-[#0B0B0E] pt-20 sm:pt-28 pb-0 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-8 pb-20 sm:pb-28">
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#6366F1] mb-4">
          {portfolioConfig.manifesto.eyebrow}
        </div>

        <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-10">
          {portfolioConfig.manifesto.headline}
        </h2>

        <div className="space-y-8">
          {paragraphsAsWords.map((words, pIdx) => (
            <p
              key={pIdx}
              className="font-display text-2xl sm:text-3xl md:text-[2.2rem] font-medium leading-[1.32] tracking-[-0.02em]"
            >
              {words.map((word, wIdx) => (
                <span key={`${pIdx}-${wIdx}`} className="manifesto-word inline-block mr-[0.26em]">
                  {word}
                </span>
              ))}
            </p>
          ))}
        </div>
      </div>

      {/* Animated SVG Wave Transition into Obsidian Studio */}
      <div className="w-full leading-none -mb-px select-none pointer-events-none">
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="w-full h-20 sm:h-28 md:h-36 block"
          aria-hidden="true"
        >
          <path
            ref={wavePathRef}
            fill="#0B0B0E"
            d="M0,64 C280,124 540,12 860,74 C1120,122 1300,32 1440,68 L1440,160 L0,160 Z"
          />
        </svg>
      </div>
    </section>
  );
}
