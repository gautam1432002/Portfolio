import React, { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';

/**
 * Clean ATS-Formatted Resume Modal
 * Supports both direct PDF download (/Gautam_Verma_Resume.pdf)
 * and formatted browser print (@media print rules in index.css).
 */
export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const { profile, links, education, experience, achievements, projects, skills } = portfolioConfig;

  return (
    <div
      className="resume-print-portal fixed inset-0 z-[80] flex items-start justify-center bg-[#0B0B0E]/80 backdrop-blur-md overflow-y-auto p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Gautam Verma ATS Resume"
    >
      <div className="relative w-full max-w-[840px] my-4">
        {/* Action Bar (hidden during print) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 mb-3 px-4 py-3 rounded-2xl bg-[#141419] border border-white/15 text-[#F7F7F5] shadow-xl">
          <div className="font-mono text-xs uppercase tracking-wider text-zinc-300">
            ATS Resume Preview // Print or Download PDF
          </div>
          <div className="flex items-center gap-2">
            <a
              href={profile.resumePdfPath}
              download={profile.resumeFileName}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#10B981] hover:bg-[#0EA572] text-[#0B0B0E] font-mono text-xs font-semibold transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#6366F1] hover:bg-[#5254E8] text-white font-mono text-xs font-semibold transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print ATS
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Resume Modal"
              className="w-9 h-9 rounded-xl bg-white/8 hover:bg-white/15 border border-white/15 flex items-center justify-center text-zinc-200 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* ATS Printable Resume Sheet */}
        <article className="resume-print-sheet bg-white text-[#0B0B0E] rounded-2xl shadow-2xl border border-black/10 p-6 sm:p-10 font-sans leading-snug">
          {/* Header */}
          <header className="border-b-2 border-[#0B0B0E] pb-4 mb-5">
            <h1 className="font-display text-3xl font-bold tracking-tight uppercase">
              {profile.name}
            </h1>
            <p className="text-sm font-semibold text-[#374151] mt-1">{profile.title}</p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#374151] mt-2 font-mono">
              <span>{profile.location}</span>
              <span>•</span>
              <span>{links.email.address}</span>
              <span>•</span>
              <span>{links.github.url}</span>
              <span>•</span>
              <span>{links.linkedin.url}</span>
            </div>
          </header>

          {/* Summary */}
          <section className="mb-5">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest border-b border-black/15 pb-1 mb-2">
              Summary
            </h2>
            <p className="text-xs sm:text-[13px] text-[#1F2937] leading-relaxed">
              {profile.headline} Core stack: {profile.coreStack.join(', ')}.
            </p>
          </section>

          {/* Education */}
          <section className="mb-5">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest border-b border-black/15 pb-1 mb-2">
              Education
            </h2>
            <div className="flex flex-wrap justify-between text-xs sm:text-[13px] font-semibold">
              <span>{education.degree} — {education.institution}</span>
              <span>{education.graduation} | CGPA: {education.cgpa}</span>
            </div>
            <ul className="mt-1.5 space-y-1 text-xs text-[#374151] list-disc list-inside">
              {education.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </section>

          {/* Experience & Leadership */}
          <section className="mb-5">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest border-b border-black/15 pb-1 mb-2">
              Experience &amp; Leadership
            </h2>
            <div className="space-y-3">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap justify-between text-xs sm:text-[13px] font-semibold">
                    <span>
                      {exp.role} — {exp.organization}
                    </span>
                    <span className="font-mono text-[11px] text-[#4B5563]">
                      {exp.period} ({exp.location})
                    </span>
                  </div>
                  <ul className="mt-1 space-y-0.5 text-xs text-[#374151] list-disc list-inside">
                    {exp.bullets.map((b, bIdx) => (
                      <li key={bIdx}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Featured Projects */}
          <section className="mb-5">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest border-b border-black/15 pb-1 mb-2">
              Key Engineering Projects
            </h2>
            <div className="space-y-2.5">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex flex-wrap justify-between text-xs sm:text-[13px] font-semibold">
                    <span>
                      {proj.title} ({proj.category})
                    </span>
                    <span className="font-mono text-[11px] text-[#4B5563]">
                      {proj.stack.join(' • ')}
                    </span>
                  </div>
                  <p className="text-xs text-[#374151] mt-0.5">{proj.summary}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills */}
          <section className="mb-5">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest border-b border-black/15 pb-1 mb-2">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#1F2937]">
              {skills.map((group) => (
                <div key={group.id}>
                  <span className="font-semibold">{group.title}: </span>
                  <span>{group.items.join(', ')}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Achievements */}
          <section>
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest border-b border-black/15 pb-1 mb-2">
              Coding &amp; Hackathon Achievements
            </h2>
            <ul className="space-y-1 text-xs text-[#374151] list-disc list-inside">
              <li>150+ Java &amp; DSA problems solved on GeeksforGeeks; 30+ MySQL challenges solved on HackerRank.</li>
              {achievements.badges.map((b) => (
                <li key={b.title}>
                  <span className="font-semibold">{b.title}:</span> {b.detail}
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
}
