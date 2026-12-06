import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { portfolioConfig } from '../data/portfolioConfig';

/**
 * Minimalist Swiss-Editorial Footer (Obsidian Dark Surface)
 * Declares data-header-theme="dark" for AdaptiveHeader compliance.
 */
export default function Footer({ onOpenResume }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      data-header-theme="dark"
      className="bg-[#0B0B0E] text-[#F7F7F5] border-t border-white/10 py-14 px-4 sm:px-8 no-print"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/8 border border-white/15 font-display font-bold text-sm">
              {portfolioConfig.brand.monogram}
            </span>
            <div>
              <div className="font-display font-bold text-lg">
                {portfolioConfig.profile.name}
              </div>
              <div className="font-mono text-xs text-zinc-400">
                {portfolioConfig.brand.tagline} • {portfolioConfig.profile.location}
              </div>
            </div>
          </div>
          <p className="font-mono text-[11px] text-zinc-500 mt-4">
            © {new Date().getFullYear()} {portfolioConfig.profile.name}. Engineered with React, Three.js, GLSL &amp; GSAP.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={portfolioConfig.links.github.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/12 border border-white/10 font-mono text-xs transition-colors"
          >
            <GithubIcon className="w-3.5 h-3.5 text-[#6366F1]" />
            GitHub
          </a>
          <a
            href={portfolioConfig.links.linkedin.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/12 border border-white/10 font-mono text-xs transition-colors"
          >
            <LinkedinIcon className="w-3.5 h-3.5 text-[#6366F1]" />
            LinkedIn
          </a>
          <a
            href={portfolioConfig.links.email.mailto}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/12 border border-white/10 font-mono text-xs transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-[#10B981]" />
            Email
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/12 border border-white/10 font-mono text-xs transition-colors cursor-pointer"
          >
            Resume ATS
          </button>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#6366F1] hover:bg-[#5254E8] text-white font-mono text-xs transition-colors cursor-pointer"
          >
            Top
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
