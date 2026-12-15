import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { portfolioConfig } from '../data/portfolioConfig';
import { HeroStageEngine } from '../webgl/HeroStageEngine';

const LAYOUT_OPTIONS = [
  { id: 'carousel', label: '3D Carousel', badge: '3D Carousel · 6 Projects' },
  { id: 'stack', label: 'Kinetic Stack', badge: 'Kinetic Stack · 6 Projects' },
  { id: 'orbital', label: 'Orbital Grid', badge: 'Orbital Grid · 6 Projects' },
  { id: 'flythrough', label: 'Fly-Through', badge: 'Fly-Through · 6 Projects' },
];

const SHADER_OPTIONS = [
  { id: 'clean', label: 'Clean' },
  { id: 'flutedGlass', label: 'Fluted Glass' },
  { id: 'chromatic', label: 'Chromatic' },
  { id: 'scanlines', label: 'Scanlines' },
];

/**
 * Hero Section (Gallery Light Surface)
 * Features the kinetic role ticker pill, centered editorial "Systems that move." headline,
 * dual .btn-roll CTAs, and the dark obsidian framed 3D WebGL stage with layout & GLSL FX pills.
 */
export default function HeroSection({ onOpenResume }) {
  const sectionRef = useRef(null);
  const stageContainerRef = useRef(null);
  const engineRef = useRef(null);

  const [layout, setLayout] = useState('carousel');
  const [shader, setShader] = useState('clean');

  useEffect(() => {
    const container = stageContainerRef.current;
    if (!container) return;

    const engine = new HeroStageEngine(container, portfolioConfig.projects, {
      initialLayout: 'carousel',
      initialShader: 'clean',
    });
    engine.init();
    engineRef.current = engine;

    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (engineRef.current) engineRef.current.setLayout(layout);
  }, [layout]);

  useEffect(() => {
    if (engineRef.current) engineRef.current.setShader(shader);
  }, [shader]);

  // Safe entrance transform (never opacity: 0 trap)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { y: 18, opacity: 0.94 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out' }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (e) => {
    if (!engineRef.current || !stageContainerRef.current) return;
    const r = stageContainerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
    const ny = -(((e.clientY - r.top) / r.height) * 2 - 1);
    engineRef.current.setPointer(nx, ny);
  };

  const activeLayoutMeta = LAYOUT_OPTIONS.find((l) => l.id === layout) || LAYOUT_OPTIONS[0];
  const activeShaderMeta = SHADER_OPTIONS.find((s) => s.id === shader) || SHADER_OPTIONS[0];

  const tickerItems = [...portfolioConfig.profile.tickerRoles, portfolioConfig.profile.tickerRoles[0]];

  return (
    <section
      id="hero"
      ref={sectionRef}
      data-header-theme="light"
      className="relative pt-28 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 overflow-hidden bg-[#F4F4F1]"
    >
      {/* Subtle Editorial Light Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[440px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 30% 45%, #5B6BFF 0%, transparent 55%), radial-gradient(circle at 72% 45%, #22D3EE 0%, transparent 58%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* Kinetic Role Ticker Pill */}
        <div className="hero-stagger inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-full bg-white border border-black/10 shadow-sm mb-7 text-xs sm:text-sm font-medium text-[#5C5C66]">
          <span>Engineering craft for</span>
          <span className="role-ticker-win px-3 rounded-full bg-[#0E0E10] text-[#F7F7F5] font-semibold">
            <span className="role-ticker-track text-center">
              {tickerItems.map((item, idx) => (
                <span key={`${item.label}-${idx}`} style={{ color: item.color }}>
                  {item.label}
                </span>
              ))}
            </span>
          </span>
        </div>

        {/* Giant Editorial Display Headline */}
        <h1 className="hero-stagger font-display font-bold text-[#111113] leading-[0.94] tracking-[-0.045em] text-[clamp(3rem,8.5vw,7rem)] max-w-5xl">
          Systems <span className="text-[#5B6BFF]">that</span> move.
        </h1>

        {/* Headline Description */}
        <p className="hero-stagger mt-6 max-w-2xl text-base sm:text-lg md:text-xl text-[#5C5C66] leading-relaxed">
          {portfolioConfig.profile.headline}
        </p>

        {/* Primary .btn-roll CTAs */}
        <div className="hero-stagger mt-7 mb-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#studio"
            className="btn-roll px-6 sm:px-7 py-3.5 rounded-full bg-[#111113] hover:bg-[#5B6BFF] text-white text-sm font-semibold shadow-lg shadow-black/10"
          >
            <span className="btn-roll-mask">
              <span className="btn-roll-label">Explore Project Studio</span>
              <span className="btn-roll-label btn-roll-label--clone" aria-hidden="true">
                Explore Project Studio
              </span>
            </span>
            <span aria-hidden="true">→</span>
          </a>

          <button
            type="button"
            onClick={onOpenResume}
            className="btn-roll px-6 sm:px-7 py-3.5 rounded-full bg-white hover:border-[#111113] text-[#111113] border border-black/15 text-sm font-semibold"
          >
            <span className="btn-roll-mask">
              <span className="btn-roll-label">View Resume PDF</span>
              <span className="btn-roll-label btn-roll-label--clone" aria-hidden="true">
                View Resume PDF
              </span>
            </span>
          </button>
        </div>

        {/* Interactive Hero Three.js 3D WebGL Stage */}
        <div className="hero-stagger w-full max-w-6xl rounded-[30px] bg-[#0E0E10] p-3 sm:p-4 shadow-[0_34px_86px_-22px_rgba(14,14,16,0.45)] border border-black/15">
          <div
            onPointerMove={handlePointerMove}
            onPointerLeave={() => engineRef.current?.setPointer(0, 0)}
            className="relative w-full h-[350px] sm:h-[440px] md:h-[500px] rounded-[22px] overflow-hidden bg-[#0E0E10] studio-dots cursor-grab active:cursor-grabbing"
          >
            <div ref={stageContainerRef} className="w-full h-full" />

            {/* Stage HUD Pills */}
            <div className="pointer-events-none absolute top-4 left-4 flex flex-wrap items-center gap-2 z-10">
              <span className="px-3 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 font-mono text-[11px] text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                <span>{activeLayoutMeta.badge}</span>
              </span>
              <span className="hidden sm:inline-block px-3 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 font-mono text-[11px] text-[#22D3EE]">
                Shader: {activeShaderMeta.label}
              </span>
            </div>

            <div className="pointer-events-none absolute top-4 right-4 z-10 px-3 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 font-mono text-[10px] text-[#A1A1AA]">
              THREE.JS · GLSL · 60FPS
            </div>

            <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 z-10 px-3.5 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/10 font-mono text-[11px] text-white/80 whitespace-nowrap">
              Move cursor to tilt 3D stage · Morph layout &amp; shaders below
            </div>
          </div>

          {/* Hero Stage Controls Bar */}
          <div className="mt-3 px-1.5 py-1.5 flex flex-col lg:flex-row items-center justify-between gap-3">
            {/* Motion Layout Switcher */}
            <div
              className="flex flex-wrap items-center justify-center gap-1.5"
              role="radiogroup"
              aria-label="Hero 3D layout"
            >
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA] mr-1 hidden sm:inline">
                Layout:
              </span>
              {LAYOUT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLayout(opt.id)}
                  className={`px-3.5 py-2 rounded-full text-xs font-mono font-semibold transition-all cursor-pointer ${
                    layout === opt.id
                      ? 'bg-[#F7F7F5] text-[#0E0E10]'
                      : 'bg-white/5 text-white/75 hover:bg-white/12 border border-white/10'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* GLSL Shader Switcher */}
            <div
              className="flex flex-wrap items-center justify-center gap-1.5"
              role="radiogroup"
              aria-label="Hero GLSL shader"
            >
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA] mr-1 hidden sm:inline">
                GLSL FX:
              </span>
              {SHADER_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setShader(opt.id)}
                  className={`px-3.5 py-2 rounded-full text-xs font-mono font-semibold transition-all cursor-pointer ${
                    shader === opt.id
                      ? 'bg-[#5B6BFF] text-white'
                      : 'bg-white/5 text-white/75 hover:bg-white/12 border border-white/10'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
