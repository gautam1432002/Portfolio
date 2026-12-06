import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, Layers, Sparkles } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import { HeroStageEngine } from '../webgl/HeroStageEngine';

const LAYOUT_OPTIONS = [
  { id: 'carousel', label: '3D Carousel' },
  { id: 'stack', label: 'Kinetic Stack' },
  { id: 'orbital', label: 'Orbital Grid' },
  { id: 'flythrough', label: 'Fly-Through' },
];

const SHADER_OPTIONS = [
  { id: 'clean', label: 'Clean' },
  { id: 'flutedGlass', label: 'Fluted Glass' },
  { id: 'chromatic', label: 'Chromatic' },
  { id: 'scanlines', label: 'Scanlines' },
];

/**
 * Hero Section (Gallery Light Surface)
 * Swiss-editorial kinetic typography paired with live morphable 3D WebGL stage
 * and two-pass GLSL shader switcher.
 */
export default function HeroSection() {
  const sectionRef = useRef(null);
  const stageContainerRef = useRef(null);
  const engineRef = useRef(null);

  const [layout, setLayout] = useState('carousel');
  const [shader, setShader] = useState('clean');

  // Initialize Hero WebGL Engine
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

  // Sync layout changes
  useEffect(() => {
    if (engineRef.current) engineRef.current.setLayout(layout);
  }, [layout]);

  // Sync shader changes
  useEffect(() => {
    if (engineRef.current) engineRef.current.setShader(shader);
  }, [shader]);

  // Safe GSAP entrance without opacity: 0 blank-screen trap
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { y: 22, opacity: 0.92 },
        { y: 0, opacity: 1, duration: 0.75, stagger: 0.08, ease: 'power3.out' }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleStagePointerMove = (e) => {
    if (!engineRef.current || !stageContainerRef.current) return;
    const rect = stageContainerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    engineRef.current.setPointer(nx, ny);
  };

  const handleStagePointerLeave = () => {
    if (engineRef.current) engineRef.current.setPointer(0, 0);
  };

  const scrollToStudio = () => {
    const el = document.getElementById('studio');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      data-header-theme="light"
      className="relative min-h-screen bg-[#F4F4F1] text-[#0B0B0E] bg-swiss-grid-light pt-28 sm:pt-32 pb-16 px-4 sm:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Metadata Strip */}
        <div className="hero-stagger flex flex-wrap items-center justify-between gap-3 border-b border-black/12 pb-4 mb-8 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-600">
          <div className="flex items-center gap-2.5">
            <span className="inline-block w-2 h-2 rounded-full bg-[#10B981]" />
            <span>{portfolioConfig.brand.edition}</span>
            <span className="text-black/25">/</span>
            <span>{portfolioConfig.profile.title}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {portfolioConfig.profile.coreStack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 rounded-full bg-black/5 border border-black/10 text-[#0B0B0E] font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Stacked Swiss-Editorial Display Headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-8">
            <h1 className="hero-stagger font-display font-bold text-[clamp(2.85rem,7.2vw,6.4rem)] leading-[0.94] tracking-[-0.04em] uppercase">
              <span className="block">Systems</span>
              <span className="block flex flex-wrap items-center gap-x-4">
                <span>That</span>
                <span className="text-[#6366F1]">Move.</span>
              </span>
            </h1>
          </div>

          <div className="lg:col-span-4 hero-stagger space-y-4">
            <p className="text-base sm:text-[17px] leading-relaxed text-zinc-700 font-normal">
              {portfolioConfig.profile.headline}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={scrollToStudio}
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0B0B0E] text-[#F7F7F5] hover:bg-[#6366F1] transition-colors font-mono text-xs uppercase tracking-wider cursor-pointer"
              >
                <span className="btn-roll">
                  <span className="btn-roll-track">
                    <span className="btn-roll-item">Explore 3D Studio</span>
                    <span className="btn-roll-item btn-roll-clone" aria-hidden="true">
                      Explore 3D Studio
                    </span>
                  </span>
                </span>
                <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <a
                href={portfolioConfig.links.github.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-black/15 bg-white/70 hover:bg-white text-xs font-mono uppercase tracking-wider transition-colors"
              >
                GitHub
                <ArrowDownRight className="w-3.5 h-3.5 -rotate-90 text-[#6366F1]" />
              </a>
            </div>
          </div>
        </div>

        {/* Interactive 3D WebGL Stage Frame */}
        <div className="hero-stagger relative rounded-3xl bg-[#0B0B0E] border border-black/15 shadow-[0_28px_70px_rgba(11,11,14,0.16)] overflow-hidden">
          {/* Stage Top Control Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/10 bg-[#111116]/90 text-[#F7F7F5]">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-zinc-400 mr-2">
                <Layers className="w-3.5 h-3.5 text-[#6366F1]" />
                Layout
              </span>
              {LAYOUT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLayout(opt.id)}
                  className={`px-2.5 py-1.5 rounded-lg font-mono text-[11px] transition-all cursor-pointer ${
                    layout === opt.id
                      ? 'bg-[#6366F1] text-white shadow-sm'
                      : 'bg-white/5 text-zinc-300 hover:bg-white/12'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-zinc-400 mr-2">
                <Sparkles className="w-3.5 h-3.5 text-[#10B981]" />
                GLSL Shader
              </span>
              {SHADER_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setShader(opt.id)}
                  className={`px-2.5 py-1.5 rounded-lg font-mono text-[11px] transition-all cursor-pointer ${
                    shader === opt.id
                      ? 'bg-[#F7F7F5] text-[#0B0B0E] font-semibold'
                      : 'bg-white/5 text-zinc-300 hover:bg-white/12'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* WebGL Canvas Container */}
          <div
            ref={stageContainerRef}
            onPointerMove={handleStagePointerMove}
            onPointerLeave={handleStagePointerLeave}
            className="relative w-full h-[360px] sm:h-[440px] lg:h-[500px]"
          />

          {/* Bottom Stage Telemetry Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-2.5 border-t border-white/10 bg-[#0B0B0E] text-zinc-400 font-mono text-[11px]">
            <span>WEBGL 2-PASS RENDER TARGET // MOVE POINTER FOR DAMPED PARALLAX</span>
            <span className="text-[#10B981]">
              ACTIVE: {layout.toUpperCase()} • {shader.toUpperCase()}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
