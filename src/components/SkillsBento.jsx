import React from 'react';
import { portfolioConfig } from '../data/portfolioConfig';

/**
 * Technical Arsenal ("03 / TECHNICAL ARSENAL")
 * 6-Card Bento skill grid + Dual-row infinite kinetic marquee of Target Engineering Roles.
 */
export default function SkillsBento() {
  const { skills, targetRoles } = portfolioConfig;

  const renderRolePill = (item, idx, prefix) => {
    const base = 'px-6 py-3 rounded-full font-display font-bold text-xl sm:text-2xl';
    let styleClass = 'bg-white border border-black/10 text-[#111113]';
    if (item.variant === 'dark') styleClass = 'bg-[#0E0E10] text-[#F7F7F5]';
    if (item.variant === 'indigo') styleClass = 'bg-[#5B6BFF] text-white';
    if (item.variant === 'dark-emerald') styleClass = 'bg-[#0E0E10] text-[#34D399]';

    return (
      <React.Fragment key={`${prefix}-${idx}`}>
        <span className={`${base} ${styleClass}`}>{item.label}</span>
        <span
          className="w-2.5 h-2.5 rounded-full shrink-0"
          style={{ backgroundColor: item.dot }}
        />
      </React.Fragment>
    );
  };

  return (
    <section
      id="skills"
      data-header-theme="light"
      className="py-20 sm:py-28 bg-[#F4F4F1] border-t border-black/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#5C5C66]">
              03 / TECHNICAL ARSENAL
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight text-[#111113] mt-2">
              Skills &amp; Technologies
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#5C5C66] leading-relaxed">
            Grounded across Java &amp; Spring Boot, Python &amp; Django REST, relational SQL databases, modern React interfaces, and practical AI tooling.
          </p>
        </div>

        {/* 6-Card Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((cat) => (
            <article
              key={cat.id}
              className="bento-card rounded-[24px] bg-white border border-black/10 p-6 flex flex-col justify-between gap-5"
            >
              <div className="flex items-center justify-between pb-3.5 border-b border-black/10">
                <h3 className="font-display font-bold text-xl text-[#111113]">{cat.title}</h3>
                <span
                  className="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-[#F4F4F1] text-[#111113]"
                  style={{ borderLeft: `3px solid ${cat.accent}` }}
                >
                  {cat.idx}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.items.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-xl bg-[#F4F4F1] hover:bg-[#111113] hover:text-white font-mono text-xs text-[#111113] transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Dual-Row Smooth CSS Infinite Kinetic Role Marquee */}
      <div className="mt-20 pt-12 border-t border-black/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-7 text-center">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#5C5C66]">
            Target Engineering Roles
          </span>
        </div>

        <div className="marquee-wrap overflow-hidden py-2 select-none">
          <div className="marquee-track marquee-left items-center gap-4">
            <div className="flex items-center gap-4 pr-4">
              {targetRoles.rowOne.map((item, idx) => renderRolePill(item, idx, 'r1a'))}
            </div>
            <div className="flex items-center gap-4 pr-4" aria-hidden="true">
              {targetRoles.rowOne.map((item, idx) => renderRolePill(item, idx, 'r1b'))}
            </div>
          </div>
        </div>

        <div className="marquee-wrap overflow-hidden py-2 mt-1.5 select-none">
          <div className="marquee-track marquee-right items-center gap-4">
            <div className="flex items-center gap-4 pr-4">
              {targetRoles.rowTwo.map((item, idx) => renderRolePill(item, idx, 'r2a'))}
            </div>
            <div className="flex items-center gap-4 pr-4" aria-hidden="true">
              {targetRoles.rowTwo.map((item, idx) => renderRolePill(item, idx, 'r2b'))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
