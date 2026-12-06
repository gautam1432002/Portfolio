import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  Cpu,
  ExternalLink,
  Film,
  ImagePlus,
  RotateCcw,
  Sliders,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import { StudioStageEngine } from '../webgl/StudioStageEngine';

const STUDIO_SHADERS = [
  { id: 'clean', label: 'Clean' },
  { id: 'flutedGlass', label: 'Fluted Glass' },
  { id: 'blueprint', label: 'Blueprint' },
  { id: 'hologram', label: 'Hologram' },
];

const ASPECT_RATIOS = ['16:9', '4:5', '1:1', '9:16'];

/**
 * Interactive 3-Column Project Studio (Obsidian Studio Dark Surface)
 * Left: Category filter + project list
 * Center: Drag-to-orbit WebGL showcase + aspect ratio + GLSL shaders + FileReader drop + PNG/WebM export
 * Right: System architecture pipeline + stack + Case Study drawer trigger
 */
export default function ProjectStudio({ onOpenCaseStudy }) {
  const projects = portfolioConfig.projects;

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...unique];
  }, [projects]);

  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedId, setSelectedId] = useState(projects[0]?.id || '');
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [shader, setShader] = useState('clean');
  const [customImageName, setCustomImageName] = useState('');
  const [isDragOver, setIsDragOver] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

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

  const viewportRef = useRef(null);
  const engineRef = useRef(null);
  const fileInputRef = useRef(null);

  // Initialize Studio WebGL Engine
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
    // Intentionally initialize once; project/aspect/shader sync via dedicated effects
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

  const showToast = (msg) => {
    setStatusMessage(msg);
    window.setTimeout(() => {
      setStatusMessage((prev) => (prev === msg ? '' : prev));
    }, 3000);
  };

  const handleFileLoad = (file) => {
    if (!file || !file.type.startsWith('image/')) {
      showToast('Please select a valid image file (PNG, JPG, WebP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result;
      if (typeof dataUrl === 'string' && engineRef.current) {
        engineRef.current.setCustomImage(dataUrl);
        setCustomImageName(file.name);
        showToast(`Loaded custom preview: ${file.name}`);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) handleFileLoad(file);
  };

  const handleSnapshotPNG = () => {
    if (!engineRef.current) return;
    const dataUrl = engineRef.current.captureSnapshot();
    if (!dataUrl) {
      showToast('Snapshot unavailable right now.');
      return;
    }
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `${activeProject.id}-${shader}.png`;
    link.click();
    showToast('Exported PNG snapshot.');
  };

  const handleRecordWebM = async () => {
    if (!engineRef.current || isRecording) return;
    setIsRecording(true);
    showToast('Recording 4s WebM showcase loop...');
    try {
      const blob = await engineRef.current.recordWebMLoop(4000);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${activeProject.id}-${shader}.webm`;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);
      showToast('4s WebM loop exported.');
    } catch (err) {
      showToast(err?.message || 'WebM recording unsupported in this browser.');
    } finally {
      setIsRecording(false);
    }
  };

  return (
    <section
      id="studio"
      data-header-theme="dark"
      className="relative bg-[#0B0B0E] text-[#F7F7F5] bg-swiss-grid-dark py-20 sm:py-28 px-4 sm:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/12 pb-8 mb-10">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#6366F1] mb-3">
              02 // INTERACTIVE PROJECT STUDIO
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              Built Systems, Live in 3D.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-md">
            Inspect each engineering build inside a real-time WebGL workstation. Orbit the model, test custom visuals, switch GLSL shaders, or export assets.
          </p>
        </div>

        {/* 3-Column Studio Workstation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT COLUMN: Filter Pills + Project Selector */}
          <div className="lg:col-span-3 flex flex-col rounded-3xl bg-[#141419] border border-white/12 p-5">
            <div className="font-mono text-[11px] uppercase tracking-widest text-zinc-400 mb-3">
              Filter Category
            </div>

            <div className="flex flex-wrap gap-1.5 mb-6">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    const nextList =
                      cat === 'All' ? projects : projects.filter((p) => p.category === cat);
                    if (nextList.length && !nextList.some((p) => p.id === selectedId)) {
                      setSelectedId(nextList[0].id);
                    }
                  }}
                  className={`px-2.5 py-1.5 rounded-lg font-mono text-[11px] transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-[#6366F1] text-white'
                      : 'bg-white/5 text-zinc-300 hover:bg-white/12'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="font-mono text-[11px] uppercase tracking-widest text-zinc-400 mb-3">
              Select Build ({filteredProjects.length})
            </div>

            <div className="space-y-2.5 flex-1">
              {filteredProjects.map((proj) => {
                const isSelected = proj.id === activeProject?.id;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setSelectedId(proj.id)}
                    className={`w-full text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-white/10 border-[#6366F1] shadow-[0_0_24px_rgba(99,102,241,0.18)]'
                        : 'bg-white/[0.03] border-white/8 hover:bg-white/[0.07]'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      <span>
                        {proj.index} // {proj.category}
                      </span>
                      <span>{proj.year}</span>
                    </div>
                    <div className="font-display font-bold text-base mt-1.5 text-white">
                      {proj.title}
                    </div>
                    <div className="text-xs text-zinc-400 mt-1 line-clamp-2">{proj.subtitle}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* CENTER COLUMN: Interactive Drag-to-Orbit WebGL Viewport */}
          <div className="lg:col-span-6 flex flex-col rounded-3xl bg-[#141419] border border-white/12 overflow-hidden">
            {/* Top Viewport Controls: Aspect Ratio + Shaders */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-b border-white/10 bg-[#0F0F14]">
              <div className="flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-[#6366F1] mr-1" />
                {ASPECT_RATIOS.map((ratio) => (
                  <button
                    key={ratio}
                    type="button"
                    onClick={() => setAspectRatio(ratio)}
                    className={`px-2 py-1 rounded-md font-mono text-[11px] transition-colors cursor-pointer ${
                      aspectRatio === ratio
                        ? 'bg-[#F7F7F5] text-[#0B0B0E] font-semibold'
                        : 'bg-white/6 text-zinc-300 hover:bg-white/12'
                    }`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#10B981] mr-1" />
                {STUDIO_SHADERS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setShader(s.id)}
                    className={`px-2.5 py-1 rounded-md font-mono text-[11px] transition-colors cursor-pointer ${
                      shader === s.id
                        ? 'bg-[#6366F1] text-white'
                        : 'bg-white/6 text-zinc-300 hover:bg-white/12'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* WebGL Canvas Dropzone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragOver(true);
              }}
              onDragLeave={() => setIsDragOver(false)}
              onDrop={handleDrop}
              className="relative flex-1 min-h-[340px] sm:min-h-[420px] bg-[#09090C]"
            >
              <div ref={viewportRef} className="w-full h-full min-h-[340px] sm:min-h-[420px]" />

              {/* Drag-and-drop overlay indicator */}
              {isDragOver && (
                <div className="absolute inset-3 rounded-2xl border-2 border-dashed border-[#6366F1] bg-[#0B0B0E]/85 flex flex-col items-center justify-center text-center p-4 pointer-events-none">
                  <ImagePlus className="w-8 h-8 text-[#6366F1] mb-2" />
                  <p className="font-display font-semibold text-base">
                    Drop image to preview inside 3D Studio
                  </p>
                </div>
              )}

              {/* Toast badge */}
              {statusMessage && (
                <div className="absolute top-3 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-[#0B0B0E]/90 border border-[#6366F1]/50 font-mono text-[11px] text-[#F7F7F5] shadow-lg pointer-events-none whitespace-nowrap">
                  {statusMessage}
                </div>
              )}

              {/* Drag to orbit hint */}
              <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-black/60 border border-white/10 font-mono text-[10px] text-zinc-300 pointer-events-none">
                DRAG TO ORBIT • DROP IMAGE TO TEST
              </div>

              <button
                type="button"
                onClick={() => engineRef.current?.resetOrbit()}
                title="Reset Orbit Camera"
                aria-label="Reset Orbit"
                className="absolute bottom-3 right-3 p-2 rounded-lg bg-black/60 hover:bg-black/85 border border-white/12 text-zinc-300 hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Bottom Studio Export & FileReader Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3.5 border-t border-white/10 bg-[#0F0F14]">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileLoad(file);
                    e.target.value = '';
                  }}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/6 hover:bg-white/12 border border-white/10 font-mono text-[11px] transition-colors cursor-pointer"
                >
                  <ImagePlus className="w-3.5 h-3.5 text-[#6366F1]" />
                  Drop / Upload Image
                </button>

                {customImageName && (
                  <button
                    type="button"
                    onClick={() => {
                      engineRef.current?.clearCustomImage();
                      setCustomImageName('');
                      showToast('Restored project preview.');
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-red-500/15 hover:bg-red-500/25 border border-red-500/30 text-red-300 font-mono text-[11px] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Reset
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleSnapshotPNG}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/6 hover:bg-white/12 border border-white/10 font-mono text-[11px] transition-colors cursor-pointer"
                >
                  <Camera className="w-3.5 h-3.5 text-[#10B981]" />
                  Snapshot PNG
                </button>

                <button
                  type="button"
                  onClick={handleRecordWebM}
                  disabled={isRecording}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl font-mono text-[11px] transition-colors cursor-pointer ${
                    isRecording
                      ? 'bg-[#EF4444] text-white animate-pulse'
                      : 'bg-[#6366F1] hover:bg-[#5254E8] text-white'
                  }`}
                >
                  <Film className="w-3.5 h-3.5" />
                  {isRecording ? 'Recording 4s...' : 'Record 4s WebM'}
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Live Architecture Pipeline + Stack + Case Study CTA */}
          <div className="lg:col-span-3 flex flex-col justify-between rounded-3xl bg-[#141419] border border-white/12 p-5">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#10B981]">
                  {activeProject?.status}
                </span>
                <span className="font-mono text-[11px] text-zinc-400">
                  {activeProject?.year}
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold">{activeProject?.title}</h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mt-2">
                {activeProject?.summary}
              </p>

              {/* Architecture Pipeline */}
              <div className="mt-6">
                <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-zinc-400 mb-3">
                  <Cpu className="w-3.5 h-3.5 text-[#6366F1]" />
                  Architecture Pipeline
                </div>
                <div className="space-y-2">
                  {(activeProject?.architecture || []).map((node) => (
                    <div
                      key={node.step}
                      className="rounded-xl bg-white/[0.04] border border-white/8 p-3"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] text-[#6366F1] font-semibold">
                          {node.step}
                        </span>
                        <span className="font-display text-xs font-semibold text-white">
                          {node.label}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-400 mt-0.5 leading-snug">
                        {node.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stack Badges */}
              <div className="mt-5">
                <div className="font-mono text-[11px] uppercase tracking-widest text-zinc-400 mb-2">
                  Stack
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(activeProject?.stack || []).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-white/6 border border-white/10 font-mono text-[10px] text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Case Study Trigger */}
            <div className="mt-6 pt-5 border-t border-white/10 space-y-2.5">
              <button
                type="button"
                onClick={() => onOpenCaseStudy(activeProject)}
                className="w-full py-3 px-4 rounded-xl bg-[#F7F7F5] hover:bg-[#6366F1] text-[#0B0B0E] hover:text-white font-mono text-xs uppercase tracking-wider font-semibold transition-colors cursor-pointer"
              >
                Open Case Study →
              </button>

              <a
                href={activeProject?.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl border border-white/12 bg-white/5 hover:bg-white/10 font-mono text-[11px] text-zinc-300 transition-colors"
              >
                View Source on GitHub
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
