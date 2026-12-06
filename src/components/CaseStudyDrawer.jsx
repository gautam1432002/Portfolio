import React, { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, Cpu, Layers, X } from 'lucide-react';
import { GithubIcon } from './BrandIcons';

/**
 * Glassmorphic Slide-Over Case Study Drawer
 * Presents full Problem / Solution / Impact / Architecture breakdown for a project.
 */
export default function CaseStudyDrawer({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[65] flex justify-end no-print"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} Case Study`}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#0B0B0E]/75 backdrop-blur-sm transition-opacity"
      />

      {/* Slide-over Panel */}
      <aside className="relative z-10 w-full max-w-2xl h-full overflow-y-auto bg-[#111116]/95 backdrop-blur-2xl border-l border-white/15 text-[#F7F7F5] p-6 sm:p-9 shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-400">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: project.accent || '#6366F1' }}
              />
              <span>
                {project.index} // {project.category}
              </span>
              <span>•</span>
              <span>{project.year}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">{project.title}</h2>
            <p className="text-sm text-zinc-400 mt-1">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Case Study Drawer"
            className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 flex items-center justify-center text-zinc-300 hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Key Metrics Strip */}
        <div className="grid grid-cols-3 gap-3 my-6">
          {(project.caseStudy?.metrics || []).map((m) => (
            <div
              key={m.label}
              className="rounded-2xl bg-white/5 border border-white/10 p-3.5"
            >
              <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                {m.label}
              </div>
              <div className="font-display font-semibold text-sm sm:text-base mt-1 text-white">
                {m.value}
              </div>
            </div>
          ))}
        </div>

        {/* Problem / Solution / Impact */}
        <div className="space-y-6">
          <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#F59E0B] mb-2">
              01 // The Problem
            </h3>
            <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-300">
              {project.caseStudy?.problem}
            </p>
          </div>

          <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#6366F1] mb-2">
              02 // Engineered Solution
            </h3>
            <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-300">
              {project.caseStudy?.solution}
            </p>
          </div>

          <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#10B981] mb-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              03 // System Impact
            </h3>
            <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-300">
              {project.caseStudy?.impact}
            </p>
          </div>
        </div>

        {/* Architecture Pipeline */}
        <div className="mt-8">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-400 mb-3">
            <Cpu className="w-3.5 h-3.5 text-[#6366F1]" />
            System Architecture Pipeline
          </div>
          <div className="space-y-2.5">
            {(project.architecture || []).map((node) => (
              <div
                key={node.step}
                className="flex items-start gap-3.5 rounded-xl bg-white/5 border border-white/10 p-3.5"
              >
                <span className="font-mono text-xs text-[#6366F1] font-semibold pt-0.5">
                  {node.step}
                </span>
                <div>
                  <div className="font-display font-semibold text-sm">{node.label}</div>
                  <div className="text-xs text-zinc-400 mt-0.5">{node.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stack Badges */}
        <div className="mt-8">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-400 mb-3">
            <Layers className="w-3.5 h-3.5 text-[#10B981]" />
            Technology Stack
          </div>
          <div className="flex flex-wrap gap-2">
            {(project.stack || []).map((item) => (
              <span
                key={item}
                className="px-3 py-1.5 rounded-xl bg-white/6 border border-white/12 font-mono text-xs text-zinc-200"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-9 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#6366F1] hover:bg-[#5254E8] text-white text-xs font-mono uppercase tracking-wider transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            Inspect Repository
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/12 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer"
          >
            Back to Studio
          </button>
        </div>
      </aside>
    </div>
  );
}
