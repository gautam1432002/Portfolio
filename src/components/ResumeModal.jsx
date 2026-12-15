import React, { useEffect } from 'react';
import { portfolioConfig } from '../data/portfolioConfig';
import AvatarImage from './AvatarImage';

/**
 * ATS Printable Resume Modal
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
      role="dialog"
      aria-modal="true"
      aria-label="ATS Printable Resume"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="resume-print-portal fixed inset-0 z-[150] bg-black/75 backdrop-blur-md p-4 sm:p-6 overflow-y-auto flex items-start justify-center"
    >
      <div className="w-full max-w-3xl my-4">
        <div className="no-print flex flex-wrap items-center justify-between gap-3 mb-3 px-1">
          <span className="font-mono text-xs text-white/85">ATS-Ready Printable Resume</span>
          <div className="flex items-center gap-2">
            <a
              href={profile.resumePdfPath}
              download={profile.resumeFileName}
              className="px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition-colors"
            >
              Download PDF
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2 rounded-full bg-[#10B981] hover:bg-[#34D399] text-[#0E0E10] text-xs font-bold transition-colors cursor-pointer"
            >
              Print / Save as PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="w-8 h-8 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#111113] text-xs font-bold transition-colors cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>

        <article className="resume-print-sheet rounded-[24px] bg-white text-[#111113] p-7 sm:p-10 shadow-2xl space-y-6">
          <div className="border-b border-black/10 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="relative w-16 h-16 rounded-2xl overflow-hidden bg-[#111113] border border-black/10 shrink-0 flex items-center justify-center">
                <AvatarImage
                  sizeClass="w-16 h-16"
                  roundedClass="rounded-2xl"
                  textSizeClass="text-xl"
                />
              </span>
              <div>
                <h2 className="font-display text-3xl font-bold leading-tight">{profile.name}</h2>
                <p className="text-sm font-medium text-[#5C5C66]">{profile.title}</p>
              </div>
            </div>
            <div className="font-mono text-[11px] text-[#5C5C66] sm:text-right space-y-0.5">
              <p>{profile.location}</p>
              <p>{links.email.address}</p>
              <p>github.com/gautam1432002 · linkedin.com/in/gautamverma114</p>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#5B6BFF] mb-1.5">
              Professional Summary
            </h3>
            <p className="text-xs sm:text-sm text-[#33333B] leading-relaxed">
              Software Engineering Graduate (B.Tech CSE, 2026, CGPA 7.51/10) passionate about building scalable web applications, backend systems, REST APIs, and AI-powered solutions using Java, Spring Boot, Python, Django, React, and relational databases.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div>
              <h3 className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#5B6BFF] mb-1.5">
                Education
              </h3>
              <p className="font-bold">{education.degree}</p>
              <p className="text-[#5C5C66]">{education.institution}</p>
              <p className="font-mono text-[11px] text-[#5C5C66] mt-0.5">
                {education.graduation} · CGPA: {education.cgpa}
              </p>
            </div>
            <div>
              <h3 className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#5B6BFF] mb-1.5">
                Achievements &amp; Coding
              </h3>
              <ul className="space-y-1 text-xs text-[#33333B]">
                {achievements.honors.map((h) => (
                  <li key={h.title}>• {h.title}</li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#5B6BFF] mb-2">
              Experience &amp; Leadership
            </h3>
            <div className="space-y-2 text-xs text-[#33333B]">
              {experience.map((exp) => (
                <p key={exp.id}>
                  <strong className="text-[#111113]">
                    {exp.role} — {exp.organization} ({exp.period}):
                  </strong>{' '}
                  {exp.summary}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#5B6BFF] mb-2">
              Featured Projects
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#33333B]">
              {projects.map((p) => (
                <p key={p.id}>
                  <strong className="text-[#111113]">{p.title}:</strong> {p.summary}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#5B6BFF] mb-1.5">
              Technical Skills
            </h3>
            <p className="text-xs text-[#33333B] leading-relaxed">
              {skills.map((cat, idx) => (
                <React.Fragment key={cat.id}>
                  <strong>{cat.title}:</strong> {cat.items.join(', ')}
                  {idx < skills.length - 1 ? ' · ' : ''}
                </React.Fragment>
              ))}
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
