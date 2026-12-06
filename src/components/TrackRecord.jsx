import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Briefcase, GraduationCap } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';

gsap.registerPlugin(ScrollTrigger);

/**
 * Track Record Section (Obsidian Dark Surface)
 * Experience & Leadership timeline, SVCE Education, and GSAP scroll-triggered stat counters.
 */
export default function TrackRecord() {
  const sectionRef = useRef(null);
  const counterRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      portfolioConfig.achievements.stats.forEach((stat, idx) => {
        const el = counterRefs.current[idx];
        if (!el) return;

        const proxy = { val: 0 };
        gsap.fromTo(
          proxy,
          { val: 0 },
          {
            val: stat.value,
            duration: 1.4,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
            onUpdate: () => {
              const formatted =
                stat.decimals > 0
                  ? proxy.val.toFixed(stat.decimals)
                  : Math.round(proxy.val).toString();
              el.textContent = `${formatted}${stat.suffix}`;
            },
          }
        );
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
      className="relative bg-[#0B0B0E] text-[#F7F7F5] bg-swiss-grid-dark py-20 sm:py-28 px-4 sm:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/12 pb-8 mb-12">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#10B981] mb-3">
              04 // TRACK RECORD &amp; CREDENTIALS
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              Experience, Leadership &amp; Proof.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-md">
            Hands-on backend and web engineering internships, campus placement leadership, and verified algorithmic problem solving.
          </p>
        </div>

        {/* Stat Counters Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">
          {achievements.stats.map((stat, idx) => (
            <div
              key={stat.id}
              className="rounded-3xl bg-[#141419] border border-white/12 p-6 sm:p-7"
            >
              <div
                ref={(el) => {
                  counterRefs.current[idx] = el;
                }}
                className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white"
              >
                {stat.decimals > 0 ? stat.value.toFixed(stat.decimals) : stat.value}
                {stat.suffix}
              </div>
              <div className="font-mono text-xs uppercase tracking-wider text-[#6366F1] mt-2">
                {stat.label}
              </div>
              <div className="text-xs text-zinc-400 mt-1">{stat.sublabel}</div>
            </div>
          ))}
        </div>

        {/* Experience + Education/Achievements Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Experience & Leadership */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-400 mb-2">
              <Briefcase className="w-4 h-4 text-[#6366F1]" />
              Experience &amp; Leadership
            </div>

            {experience.map((item) => (
              <article
                key={item.id}
                className="rounded-3xl bg-[#141419] border border-white/12 p-6 hover:border-[#6366F1]/50 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-xl font-bold">{item.role}</h3>
                    <div className="text-sm text-[#6366F1] font-medium mt-0.5">
                      {item.organization}
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/6 border border-white/10 font-mono text-[11px] text-zinc-300">
                    {item.period} • {item.location}
                  </span>
                </div>

                <p className="text-sm text-zinc-300 mt-3 leading-relaxed">{item.summary}</p>

                <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-zinc-400 list-disc list-inside">
                  {item.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-white/8">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 font-mono text-[10px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {/* Education & Hackathon Recognition */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-400 mb-4">
                <GraduationCap className="w-4 h-4 text-[#10B981]" />
                Education
              </div>

              <div className="rounded-3xl bg-[#141419] border border-white/12 p-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10B981]/12 border border-[#10B981]/25 font-mono text-[11px] text-[#10B981]">
                  {education.graduation} • CGPA {education.cgpa}
                </div>
                <h3 className="font-display text-xl font-bold mt-4">{education.degree}</h3>
                <p className="text-sm text-zinc-300 mt-1">{education.institution}</p>

                <ul className="mt-4 space-y-2 text-xs sm:text-sm text-zinc-400 border-t border-white/10 pt-4">
                  {education.highlights.map((hl, idx) => (
                    <li key={idx} className="leading-relaxed">
                      • {hl}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-400 mb-4">
                <Award className="w-4 h-4 text-[#F59E0B]" />
                Hackathons &amp; Recognition
              </div>

              <div className="space-y-4">
                {achievements.badges.map((badge) => (
                  <div
                    key={badge.title}
                    className="rounded-3xl bg-[#141419] border border-white/12 p-6"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#F59E0B]">
                      {badge.tag}
                    </span>
                    <h4 className="font-display text-lg font-bold mt-1">{badge.title}</h4>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed">
                      {badge.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
