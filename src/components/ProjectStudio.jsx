import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Film, ImagePlus, Trash2 } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import { ASPECT_PRESETS, StudioStageEngine } from '../webgl/StudioStageEngine';

const STUDIO_SHADERS = [
  { id: 'clean', label: 'Clean' },
  { id: 'flutedGlass', label: 'Fluted Glass' },
  { id: 'blueprint', label: 'Blueprint' },
  { id: 'hologram', label: 'Hologram' },
];

const ASPECT_RATIOS = ['16:9', '4:5', '1:1', '9:16'];

/**
 * Interactive 3-Column Project Studio ("02 / PROJECT STUDIO")
 * Left rail: Project selector + category filter pills
 * Center viewport: 3D Metallic Device Chassis with aspect-ratio frame morphing, GLSL FX,
 *   drag-to-orbit, FileReader custom image test, Snapshot PNG & 4s WebM MediaRecorder export
 * Right inspector: Tech stack, horizontal pipeline, key features, Case Study & GitHub CTAs
 */
export default function ProjectStudio({ onOpenCaseStudy, onNotify }) {
  const projects = portfolioConfig.projects;

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...unique];
  }, [projects]);

  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedId, setSelectedId] = useState(projects[0]?.id || '');
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [shader, setShader] = useState('clean');
  const [frameDim, setFrameDim] = useState({ width: 440, height: 248 });
  const [customImageName, setCustomImageName] = useState('');
  const [isDragOver, setIsDragOver] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  const activeProject = useMemo(() => {
    return (
      filteredProjects.find((p) => p.id === selectedId) ||
      filteredProjects[0] ||
      projects[0]
    );
  }, [filteredProjects, selectedId, projects]);

  const frameParentRef = useRef(null);
  const viewportRef = useRef(null);
  const engineRef = useRef(null);
  const fileInputRef = useRef(null);

  const computeFrameDimensions = useCallback((ratioStr) => {
    const preset = ASPECT_PRESETS[ratioStr] || ASPECT_PRESETS['16:9'];
    const asp = preset.ratio;
    const parentW = frameParentRef.current?.clientWidth || 460;
    const maxW = Math.min(Math.max(parentW - 12, 240), 480);
    const maxH = window.innerWidth < 640 ? 310 : 395;
    let w = maxW;
    let h = w / asp;
    if (h > maxH) {
      h = maxH;
      w = h * asp;
    }
    return { width: Math.round(w), height: Math.round(h) };
  }, []);

  useEffect(() => {
    const updateDim = () => setFrameDim(computeFrameDimensions(aspectRatio));
    updateDim();
    window.addEventListener('resize', updateDim);
    return () => window.removeEventListener('resize', updateDim);
  }, [aspectRatio, computeFrameDimensions]);

  useEffect(() => {
    const container = viewportRef.current;
    if (!container || !activeProject) return;

    const engine = new StudioStageEngine(container, activeProject, {
      initialAspect: aspectRatio,
      initialShader: shader,
    });
    engine.init();
    engineRef.current = engine;

    return () => {
      engine.dispose();
      engineRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (engineRef.current && activeProject) {
      engineRef.current.setProject(activeProject);
      setCustomImageName('');
    }
  }, [activeProject]);

  useEffect(() => {
    if (engineRef.current) engineRef.current.setAspectRatio(aspectRatio);
  }, [aspectRatio]);

  useEffect(() => {
    if (engineRef.current) engineRef.current.setShader(shader);
  }, [shader]);

  const notify = (msg, color = '#10B981') => {
    if (onNotify) onNotify(msg, color);
  };

  const handleFileLoad = (file) => {
    if (!file || !file.type.startsWith('image/')) {
      notify('Please choose a valid image file (PNG, JPG, WebP).', '#EF4444');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result;
      if (typeof dataUrl === 'string' && engineRef.current) {
        engineRef.current.setCustomImage(dataUrl);
        setCustomImageName(file.name);
        notify(`Previewing "${file.name}" on 3D device screen`, '#5B6BFF');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSnapshotPNG = () => {
    if (!engineRef.current) return;
    const dataUrl = engineRef.current.captureSnapshot();
    if (!dataUrl) {
      notify('Snapshot export unavailable in this browser.', '#EF4444');
      return;
    }
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `gautam-verma-${activeProject.id}-${aspectRatio.replace(':', 'x')}.png`;
    a.click();
    notify(`Snapshot PNG saved for "${activeProject.title}"!`, '#10B981');
  };

  const handleRecordWebM = async () => {
    if (!engineRef.current || isRecording) return;
    setIsRecording(true);
    notify('Recording 4s WebM loop...', '#5B6BFF');
    try {
      const blob = await engineRef.current.recordWebMLoop(4000);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `gautam-verma-${activeProject.id}-${shader}.webm`;
      a.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);
      notify(`4s WebM loop exported for "${activeProject.title}"!`, '#10B981');
    } catch (err) {
      notify(err?.message || 'WebM recording unavailable in this browser.', '#EF4444');
    } finally {
      setIsRecording(false);
    }
  };

  return (
    <section
      id="studio"
      data-header-theme="dark"
      className="relative py-16 sm:py-24 px-4 sm:px-6 bg-[#0E0E10] text-[#F7F7F5] overflow-hidden"
    >
      <div className="relative max-w-[1400px] mx-auto">
        {/* Header & Category Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#22D3EE] mb-2.5">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              02 / PROJECT STUDIO
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl lg:text-[3.4rem] tracking-tight text-white leading-[1.04]">
              Featured engineering builds.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap items-center gap-2"
          >
            {categories.map((cat) => {
              const label = cat === 'All' ? `All (${projects.length})` : cat;
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    const next =
                      cat === 'All' ? projects : projects.filter((p) => p.category === cat);
                    if (next.length && !next.some((p) => p.id === selectedId)) {
                      setSelectedId(next[0].id);
                    }
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-mono font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#F7F7F5] text-[#0E0E10]'
                      : 'bg-white/5 text-white/75 hover:bg-white/12 border border-white/10'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Studio Workbench */}
        <div className="rounded-[28px] bg-[#141419] border border-white/10 overflow-hidden shadow-[0_38px_90px_-24px_rgba(0,0,0,0.85)]">
          {/* Top Workbench Chrome */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#101015] border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
              </div>
              <span className="font-mono text-xs text-white/70">gautam.verma / studio</span>
              <span className="hidden sm:inline-block font-mono text-[11px] px-2.5 py-0.5 rounded-md bg-[#5B6BFF]/20 text-[#A5B4FC] border border-[#5B6BFF]/35">
                {activeProject?.id}
              </span>
            </div>

            {/* Ratio Switcher + Export Controls */}
            <div className="flex flex-wrap items-center gap-2">
              <div
                className="flex items-center gap-1 p-1 rounded-full bg-white/5 border border-white/10"
                role="radiogroup"
                aria-label="Device aspect ratio"
              >
                {ASPECT_RATIOS.map((ratio) => (
                  <button
                    key={ratio}
                    type="button"
                    onClick={() => setAspectRatio(ratio)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold transition-colors cursor-pointer ${
                      aspectRatio === ratio
                        ? 'bg-[#F7F7F5] text-[#0E0E10]'
                        : 'text-white/65 hover:text-white'
                    }`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleSnapshotPNG}
                className="btn-roll px-3.5 py-1.5 rounded-full bg-[#10B981] hover:bg-[#34D399] text-[#0E0E10] text-xs font-bold"
              >
                <span className="btn-roll-mask">
                  <span className="btn-roll-label">Snapshot PNG</span>
                  <span className="btn-roll-label btn-roll-label--clone" aria-hidden="true">
                    Snapshot PNG
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={handleRecordWebM}
                disabled={isRecording}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  isRecording
                    ? 'bg-[#EF4444] text-white animate-pulse'
                    : 'bg-[#5B6BFF] hover:bg-[#4959EB] text-white'
                }`}
              >
                <Film className="w-3.5 h-3.5" />
                <span>{isRecording ? 'Recording 4s...' : '4s WebM'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Rail: Project Selector */}
            <aside className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-white/10 p-3.5 sm:p-4 bg-[#111116] max-h-[620px] overflow-y-auto dark-scroll">
              <div className="flex items-center justify-between px-2 mb-3">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA]">
                  Select Project
                </span>
                <span className="font-mono text-[10px] text-[#22D3EE]">
                  {filteredProjects.length} / {projects.length}
                </span>
              </div>

              <div className="flex flex-col gap-2">
                {filteredProjects.map((p) => {
                  const isSelected = p.id === activeProject?.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedId(p.id)}
                      className={
                        isSelected
                          ? 'w-full text-left p-3.5 rounded-2xl bg-[#F7F7F5] text-[#0E0E10] shadow-md transition-all cursor-pointer'
                          : 'w-full text-left p-3.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] text-white border border-white/10 transition-all cursor-pointer'
                      }
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span
                          className={`font-mono text-[10px] font-bold ${
                            isSelected ? 'text-[#5B6BFF]' : 'text-[#A1A1AA]'
                          }`}
                        >
                          {p.num}
                        </span>
                        <span
                          className={`font-mono text-[10px] px-2 py-0.5 rounded-full ${
                            isSelected ? 'bg-black/10 text-[#0E0E10]' : 'bg-white/10 text-white/75'
                          }`}
                        >
                          {p.category}
                        </span>
                      </div>
                      <p className="font-display font-bold text-sm leading-tight">{p.title}</p>
                      <p
                        className={`text-[11px] mt-0.5 truncate ${
                          isSelected ? 'text-[#5C5C66]' : 'text-[#A1A1AA]'
                        }`}
                      >
                        {p.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Center Stage: Interactive Drag-to-Orbit 3D Device Viewport */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragOver(true);
              }}
              onDragLeave={() => setIsDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragOver(false);
                const file = e.dataTransfer?.files?.[0];
                if (file) handleFileLoad(file);
              }}
              className="lg:col-span-5 studio-dots relative flex flex-col items-center justify-between p-4 sm:p-6 min-h-[420px] sm:min-h-[540px] bg-[#0B0B0E] border-b lg:border-b-0 lg:border-r border-white/10"
            >
              {/* Shader FX Toggles */}
              <div className="w-full flex flex-wrap items-center justify-between gap-2 mb-3">
                <div
                  className="flex flex-wrap items-center gap-1.5"
                  role="radiogroup"
                  aria-label="Studio shader"
                >
                  {STUDIO_SHADERS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setShader(s.id)}
                      className={`px-3 py-1 rounded-full text-[11px] font-mono font-semibold transition-colors cursor-pointer ${
                        shader === s.id
                          ? 'bg-[#5B6BFF] text-white'
                          : 'bg-white/5 text-white/70 hover:text-white border border-white/10'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-[10px] text-[#A1A1AA]">
                  {ASPECT_PRESETS[aspectRatio]?.label || aspectRatio}
                </span>
              </div>

              {/* 3D Viewport Frame */}
              <div ref={frameParentRef} className="flex-1 w-full flex items-center justify-center py-2">
                <div
                  style={{ width: `${frameDim.width}px`, height: `${frameDim.height}px` }}
                  className="studio-frame-transition relative rounded-2xl overflow-hidden bg-[#0E0E10]"
                >
                  <div ref={viewportRef} className="w-full h-full" />

                  {isDragOver && (
                    <div className="absolute inset-2 rounded-xl border-2 border-dashed border-[#5B6BFF] bg-[#0E0E10]/85 flex flex-col items-center justify-center text-center p-4 pointer-events-none">
                      <ImagePlus className="w-7 h-7 text-[#5B6BFF] mb-1.5" />
                      <p className="font-display font-semibold text-sm text-white">
                        Drop image to preview inside 3D device
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Controls: Drag hint + Custom Image FileReader + Reset Orbit */}
              <div className="mt-3 w-full flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#A1A1AA]">
                <span>Drag viewport to orbit 3D device</span>

                <div className="flex items-center gap-3">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleFileLoad(f);
                      e.target.value = '';
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1 text-white/80 hover:text-[#22D3EE] transition-colors cursor-pointer"
                  >
                    <ImagePlus className="w-3.5 h-3.5" />
                    <span>Test Image</span>
                  </button>

                  {customImageName && (
                    <button
                      type="button"
                      onClick={() => {
                        engineRef.current?.clearCustomImage();
                        setCustomImageName('');
                        notify('Restored project UI screen', '#A1A1AA');
                      }}
                      className="inline-flex items-center gap-1 text-red-400 hover:text-red-300 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Clear</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => engineRef.current?.resetOrbit()}
                    className="text-[#22D3EE] hover:underline cursor-pointer"
                  >
                    Reset Orbit
                  </button>
                </div>
              </div>
            </div>

            {/* Right Inspector: Architecture, Stack & Case Study */}
            <aside className="lg:col-span-4 p-5 sm:p-6 bg-[#141419] flex flex-col justify-between gap-5 max-h-[620px] overflow-y-auto dark-scroll">
              <div className="space-y-5">
                <div>
                  <span className="inline-flex items-center font-mono text-[11px] font-semibold px-3 py-1 rounded-full bg-[#5B6BFF]/20 text-[#A5B4FC] border border-[#5B6BFF]/40 mb-3">
                    {activeProject?.category}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {activeProject?.title}
                  </h3>
                  <p className="font-mono text-xs text-[#22D3EE] mt-1">
                    {activeProject?.subtitle}
                  </p>
                  <p className="text-sm text-[#B4B4C2] leading-relaxed mt-3">
                    {activeProject?.summary}
                  </p>
                </div>

                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA] mb-2">
                    Tech Stack
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {(activeProject?.stack || []).map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/10 font-mono text-[11px] text-white/90"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#0E0E10] border border-white/10 p-3.5">
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA] mb-2.5">
                    Architecture Pipeline
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                    {(activeProject?.pipeline || []).map((node, i, arr) => (
                      <React.Fragment key={node}>
                        <span className="px-2.5 py-1 rounded-md bg-[#5B6BFF]/20 border border-[#5B6BFF]/40 text-[#E0E7FF]">
                          {node}
                        </span>
                        {i < arr.length - 1 && <span className="text-[#22D3EE]">→</span>}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA] mb-2">
                    Key Features
                  </span>
                  <ul className="space-y-2 text-xs sm:text-[13px] text-white/85">
                    {(activeProject?.features || []).map((f, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#34D399] font-bold">›</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenCaseStudy(activeProject)}
                  className="btn-roll flex-1 px-4 py-3 rounded-full bg-[#F7F7F5] hover:bg-[#5B6BFF] text-[#0E0E10] hover:text-white text-xs font-bold"
                >
                  <span className="btn-roll-mask">
                    <span className="btn-roll-label">Open Case Study</span>
                    <span className="btn-roll-label btn-roll-label--clone" aria-hidden="true">
                      Open Case Study
                    </span>
                  </span>
                </button>
                <a
                  href={activeProject?.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-roll px-4 py-3 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 text-white text-xs font-semibold"
                >
                  <span className="btn-roll-mask">
                    <span className="btn-roll-label">GitHub ↗</span>
                    <span className="btn-roll-label btn-roll-label--clone" aria-hidden="true">
                      GitHub ↗
                    </span>
                  </span>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
