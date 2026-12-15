import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioConfig } from '../data/portfolioConfig';

gsap.registerPlugin(ScrollTrigger);

/**
 * The Track Record Section ("04 / THE TRACK RECORD")
 * 4 animated stat counters (7.51, 150+, 30+, 2x) + Experience & Leadership timeline,
 * Education card, and Hackathons & Honors card.
 */
export default function TrackRecord() {
  const sectionRef = useRef(null);
  const statsStripRef = useRef(null);
  const counterRefs = useRef([]);

  useEffect(() => {
    const reducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      portfolioConfig.achievements.stats.forEach((stat, idx) => {
        const el = counterRefs.current[idx];
        if (!el) return;
        const obj = { v: 0 };

        ScrollTrigger.create({
          trigger: statsStripRef.current,
          start: 'top 85%',
          once: true,
          onEnter: () => {
            gsap.to(obj, {
              v: stat.value,
              duration: 1.3,
              ease: 'power3.out',
              onUpdate: () => {
                el.textContent = obj.v.toFixed(stat.decimals) + stat.suffix;
              },
            });
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const { education, experience, achievements } = portfolioConfig;

  return (
    <section
      id="track-record"
      ref={sectionRef}
      data-header-theme="dark"
      className="py-20 sm:py-28 px-4 sm:px-6 bg-[#0E0E10] text-[#F7F7F5] border-y border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#22D3EE]">
            04 / THE TRACK RECORD
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight text-white mt-2">
            Education, experience &amp; milestones.
          </h2>
        </div>

        {/* 4 Animated Stat Counters */}
        <div ref={statsStripRef} className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {achievements.stats.map((stat, idx) => (
            <div
              key={stat.id}
              className={
                stat.featured
                  ? 'rounded-[24px] bg-gradient-to-br from-[#1C1F36] to-[#121420] border border-[#5B6BFF]/45 p-6'
                  : 'rounded-[24px] bg-[#15151B] border border-white/10 p-6'
              }
            >
              <span
                className={`font-mono text-[11px] uppercase tracking-wider ${
                  stat.featured ? 'text-[#34D399]' : 'text-[#A1A1AA]'
                }`}
              >
                {stat.tag}
              </span>
              <p
                className="font-display font-bold text-4xl sm:text-5xl mt-3"
                style={{ color: stat.color }}
              >
                <span
                  ref={(el) => {
                    counterRefs.current[idx] = el;
                  }}
                >
                  {stat.decimals > 0 ? stat.value.toFixed(stat.decimals) : stat.value}
                  {stat.suffix}
                </span>
              </p>
              <p
                className={`text-xs sm:text-sm mt-1.5 ${
                  stat.featured ? 'text-[#D4D4DF]' : 'text-[#A1A1AA]'
                }`}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Experience & Education Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 01 Experience & Leadership Timeline */}
          <article className="lg:col-span-7 rounded-[28px] bg-[#15151B] border border-white/10 p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
              <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-white text-[#0E0E10]">
                01
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-[#A1A1AA]">
                Experience &amp; Leadership
              </span>
            </div>

            <div className="space-y-6">
              {experience.map((item) => (
                <div
                  key={item.id}
                  className="pl-5 border-l-2"
                  style={{ borderColor: item.accent }}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                      {item.role}
                    </h3>
                    <span className="font-mono text-xs text-[#A1A1AA]">{item.period}</span>
                  </div>
                  <p
                    className="font-mono text-xs font-semibold mt-0.5"
                    style={{ color: item.accent }}
                  >
                    {item.organization}
                  </p>
                  <p className="text-sm text-[#B4B4C2] mt-2 leading-relaxed">{item.summary}</p>
                </div>
              ))}
            </div>
          </article>

          {/* 02 Education + 03 Hackathons & Honors */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <article className="rounded-[28px] bg-[#15151B] border border-white/10 p-6 sm:p-8">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-[#5B6BFF] text-white">
                  02
                </span>
                <span className="font-mono text-xs uppercase tracking-widest text-[#A1A1AA]">
                  Education
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#A5B4FC]">
                    {education.graduation}
                  </span>
                  <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#5B6BFF]/20 text-white border border-[#5B6BFF]/40">
                    CGPA: {education.cgpa}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-white">{education.degree}</h3>
                <p className="text-sm text-[#A1A1AA]">{education.institution}</p>
              </div>
            </article>

            <article className="rounded-[28px] bg-[#15151B] border border-white/10 p-6 sm:p-8 flex-1">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-[#10B981] text-[#0E0E10]">
                  03
                </span>
                <span className="font-mono text-xs uppercase tracking-widest text-[#A1A1AA]">
                  Hackathons &amp; Honors
                </span>
              </div>

              <ul className="space-y-3.5 text-sm">
                {achievements.honors.map((honor) => (
                  <li key={honor.title} className="flex items-start gap-3">
                    <span
                      className="w-6 h-6 rounded-full font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5"
                      style={{ backgroundColor: honor.badgeBg, color: honor.badgeColor }}
                    >
                      {honor.badge}
                    </span>
                    <div>
                      <p className="font-semibold text-white">{honor.title}</p>
                      <p className="text-xs text-[#A1A1AA] mt-0.5">{honor.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
