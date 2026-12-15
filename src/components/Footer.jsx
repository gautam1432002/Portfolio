import React from 'react';
import { portfolioConfig } from '../data/portfolioConfig';

/**
 * Editorial Dark Footer with Monumental Brand Display Wordmark
 * Declares data-header-theme="dark" for AdaptiveHeader compliance.
 */
export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      data-header-theme="dark"
      className="bg-[#0E0E10] text-[#F7F7F5] overflow-hidden border-t border-white/10 no-print"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-10 border-b border-white/10">
          <div>
            <p className="font-mono text-xs text-[#A1A1AA]">SYSTEMS THAT MOVE — PORTFOLIO</p>
            <p className="text-sm text-white/80 mt-1">
              Java · Spring Boot · Python · Django · React · PostgreSQL
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-white/75">
            <a href="#about" className="hover:text-[#22D3EE] transition-colors">
              About
            </a>
            <a href="#studio" className="hover:text-[#22D3EE] transition-colors">
              Studio
            </a>
            <a href="#skills" className="hover:text-[#22D3EE] transition-colors">
              Skills
            </a>
            <a href="#track-record" className="hover:text-[#22D3EE] transition-colors">
              Track Record
            </a>
            <a href="#contact" className="hover:text-[#34D399] transition-colors">
              Contact
            </a>
          </div>
        </div>

        <div className="py-10 sm:py-14 text-center select-none overflow-hidden">
          <p className="font-display font-bold tracking-[-0.055em] leading-[0.86] text-[clamp(3rem,11.5vw,10rem)] text-white/95 uppercase">
            {portfolioConfig.profile.name}
          </p>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs text-[#A1A1AA]">
          <span>
            © {new Date().getFullYear()} {portfolioConfig.profile.name} ·{' '}
            {portfolioConfig.profile.shortLocation}, India
          </span>
          <a href="#top" onClick={scrollToTop} className="hover:text-[#22D3EE] transition-colors">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
