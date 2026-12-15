import React, { useEffect, useRef } from 'react';
import { drawProjectCardOnCanvas } from '../utils/canvasTextures';

/**
 * Case Study Glassmorphic Slide-Over Drawer
 * Renders live procedural UI mockup preview canvas, Problem Statement,
 * horizontal Architecture Pipeline, Key Features, and Tech Stack.
 */
export default function CaseStudyDrawer({ project, onClose }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    if (canvasRef.current) {
      drawProjectCardOnCanvas(canvasRef.current, project, 960, 540);
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cs-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[130] bg-black/70 backdrop-blur-md flex justify-end no-print"
    >
      <div className="w-full max-w-2xl h-full bg-[#111116] text-[#F7F7F5] border-l border-white/10 p-6 sm:p-9 overflow-y-auto dark-scroll flex flex-col justify-between gap-8 shadow-2xl">
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <span className="font-mono text-xs px-3 py-1 rounded-full bg-[#5B6BFF]/20 text-[#22D3EE] border border-[#22D3EE]/35">
              {project.num} · {project.category}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white hover:text-[#111113] flex items-center justify-center font-bold text-sm transition-colors cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div>
            <h3 id="cs-title" className="font-display text-3xl sm:text-4xl font-bold text-white">
              {project.title}
            </h3>
            <p className="font-mono text-xs text-[#34D399] mt-1">{project.subtitle}</p>
          </div>

          {/* Live Rendered Project Mockup Canvas */}
          <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#0E0E10]">
            <canvas ref={canvasRef} width={960} height={540} className="w-full h-auto block" />
          </div>

          <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA]">
              Problem Statement
            </span>
            <p className="text-sm text-white/85 mt-1.5 leading-relaxed">{project.problem}</p>
          </div>

          <div className="rounded-2xl bg-[#0E0E10] border border-white/10 p-4">
            <span className="block font-mono text-[10px] uppercase tracking-widest text-[#22D3EE] mb-2.5">
              Architecture Pipeline
            </span>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              {(project.pipeline || []).map((node, i, arr) => (
                <React.Fragment key={node}>
                  <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/15 text-white">
                    {node}
                  </span>
                  {i < arr.length - 1 && <span className="text-[#22D3EE]">→</span>}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA] mb-2.5">
              Key Features
            </span>
            <ul className="space-y-2 text-sm text-white/85">
              {(project.features || []).map((f, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-[#34D399] font-bold">✓</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA] mb-2.5">
              Tech Stack
            </span>
            <div className="flex flex-wrap gap-2">
              {(project.stack || []).map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 rounded-full bg-[#5B6BFF]/20 border border-[#5B6BFF]/40 font-mono text-xs text-[#E0E7FF]"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-5 border-t border-white/10 flex items-center justify-between gap-3">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-roll px-6 py-3 rounded-full bg-[#F7F7F5] hover:bg-[#10B981] text-[#0E0E10] text-xs font-bold"
          >
            <span className="btn-roll-mask">
              <span className="btn-roll-label">View on GitHub ↗</span>
              <span className="btn-roll-label btn-roll-label--clone" aria-hidden="true">
                View on GitHub ↗
              </span>
            </span>
          </a>
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-mono text-[#A1A1AA] hover:text-white cursor-pointer"
          >
            Close Drawer
          </button>
        </div>
      </div>
    </div>
  );
}
