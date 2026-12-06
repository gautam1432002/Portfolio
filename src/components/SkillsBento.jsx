import React from 'react';
import { portfolioConfig } from '../data/portfolioConfig';

/**
 * Technical Arsenal (Gallery Light Surface)
 * 6-Card Bento skill grid + Dual-row infinite kinetic marquee of target engineering roles.
 */
export default function SkillsBento() {
  const { skills, targetRoles } = portfolioConfig;

  return (
    <section
      id="skills"
      data-header-theme="light"
      className="relative bg-[#F4F4F1] text-[#0B0B0E] bg-swiss-grid-light py-20 sm:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/12 pb-8 mb-12">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#6366F1] mb-3">
              03 // TECHNICAL ARSENAL
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              Stack Built for Production.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-600 max-w-md">
            Balanced across Java &amp; Python backend engineering, relational SQL systems, React interfaces, and applied AI verification.
          </p>
        </div>

        {/* 6-Card Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((group) => (
            <div
              key={group.id}
              className="group rounded-3xl bg-white border border-black/10 p-6 sm:p-7 shadow-[0_8px_30px_rgba(11,11,14,0.04)] hover:shadow-[0_18px_45px_rgba(99,102,241,0.12)] hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-semibold text-zinc-400">
                  {group.code}
                </span>
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: group.accent }}
                />
              </div>

              <h3 className="font-display text-xl font-bold tracking-tight">{group.title}</h3>
              <p className="text-sm text-zinc-600 mt-2 leading-relaxed">{group.description}</p>

              <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-black/8">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-lg bg-[#F4F4F1] border border-black/8 font-mono text-[11px] font-medium text-[#0B0B0E]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dual-Row Infinite Kinetic Marquee of Target Roles */}
      <div className="mt-16 sm:mt-20 border-y border-black/10 bg-white/70 py-5 marquee-wrap select-none">
        <div className="overflow-hidden mb-3">
          <div className="marquee-track-left">
            {[...targetRoles.rowOne, ...targetRoles.rowOne].map((role, idx) => (
              <span
                key={`r1-${idx}`}
                className="inline-flex items-center gap-4 px-5 font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0B0B0E]"
              >
                <span>{role}</span>
                <span className="w-2 h-2 rounded-full bg-[#6366F1]" />
              </span>
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="marquee-track-right">
            {[...targetRoles.rowTwo, ...targetRoles.rowTwo].map((role, idx) => (
              <span
                key={`r2-${idx}`}
                className="inline-flex items-center gap-4 px-5 font-mono text-sm sm:text-base uppercase tracking-widest text-zinc-600"
              >
                <span>{role}</span>
                <span className="text-[#10B981]">//</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
