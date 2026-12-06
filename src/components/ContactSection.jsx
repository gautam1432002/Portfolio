import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { portfolioConfig } from '../data/portfolioConfig';
import { useISTClock } from '../utils/timeUtils';

/**
 * Contact Section (Gallery Light Surface)
 * Live Indore IST clock, one-click Copy Email toast, and Web3Forms-ready form
 * with graceful local demo fallback when VITE_WEB3FORMS_KEY is unset.
 */
export default function ContactSection() {
  const istTime = useISTClock();
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitStatus, setSubmitStatus] = useState({ state: 'idle', note: '' });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioConfig.links.email.address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setSubmitStatus({ state: 'error', note: 'Please complete all fields before sending.' });
      return;
    }

    const web3Key = import.meta.env.VITE_WEB3FORMS_KEY;
    setSubmitStatus({ state: 'submitting', note: 'Dispatching message...' });

    if (!web3Key) {
      // Graceful local demo fallback when VITE_WEB3FORMS_KEY is unset
      window.setTimeout(() => {
        setSubmitStatus({
          state: 'success',
          note: `Demo mode active (VITE_WEB3FORMS_KEY not set). Message from ${formState.name} verified locally!`,
        });
        setFormState({ name: '', email: '', message: '' });
      }, 450);
      return;
    }

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3Key,
          subject: `Portfolio Inquiry from ${formState.name}`,
          from_name: formState.name,
          email: formState.email,
          message: formState.message,
        }),
      });
      const json = await res.json();
      if (json.success) {
        setSubmitStatus({
          state: 'success',
          note: 'Message delivered! Gautam will respond shortly.',
        });
        setFormState({ name: '', email: '', message: '' });
      } else {
        setSubmitStatus({
          state: 'error',
          note: json.message || 'Unable to send message right now.',
        });
      }
    } catch {
      setSubmitStatus({
        state: 'error',
        note: 'Network error while dispatching message. Try direct email copy.',
      });
    }
  };

  return (
    <section
      id="contact"
      data-header-theme="light"
      className="relative bg-[#F4F4F1] text-[#0B0B0E] bg-swiss-grid-light py-20 sm:py-28 px-4 sm:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Info & Live Telemetry */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#6366F1] mb-3">
                05 // INITIATE CONTACT
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                Let&apos;s Build Reliable Systems.
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 mt-4 leading-relaxed">
                Open to full-time Software Engineer, Java/Python Backend, and Full-Stack React roles. Reach out directly or drop an inquiry.
              </p>
            </div>

            {/* Live Indore IST Card */}
            <div className="rounded-3xl bg-white border border-black/10 p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-black/8 pb-4">
                <div className="flex items-center gap-2 font-mono text-xs text-zinc-600">
                  <MapPin className="w-4 h-4 text-[#6366F1]" />
                  {portfolioConfig.profile.location}
                </div>
                <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0B0B0E]">
                  <Clock className="w-3.5 h-3.5 text-[#10B981]" />
                  {istTime} {portfolioConfig.profile.timezoneLabel}
                </div>
              </div>

              {/* One-Click Copy Email */}
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Direct Email
                  </div>
                  <div className="font-mono text-xs sm:text-sm font-medium truncate mt-0.5">
                    {portfolioConfig.links.email.address}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B0B0E] hover:bg-[#6366F1] text-white font-mono text-xs transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#10B981]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* Toast confirmation */}
              {copied && (
                <div className="rounded-xl bg-[#10B981]/12 border border-[#10B981]/25 px-3 py-2 font-mono text-xs text-[#065F46]">
                  Email copied to clipboard!
                </div>
              )}

              {/* Social Links */}
              <div className="flex flex-wrap gap-2 pt-2">
                <a
                  href={portfolioConfig.links.github.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F4F4F1] hover:bg-black/10 border border-black/10 font-mono text-xs transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5 text-[#6366F1]" />
                  GitHub
                  <ArrowUpRight className="w-3 h-3" />
                </a>
                <a
                  href={portfolioConfig.links.linkedin.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F4F4F1] hover:bg-black/10 border border-black/10 font-mono text-xs transition-colors"
                >
                  <LinkedinIcon className="w-3.5 h-3.5 text-[#6366F1]" />
                  LinkedIn
                  <ArrowUpRight className="w-3 h-3" />
                </a>
                <a
                  href={portfolioConfig.links.email.mailto}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F4F4F1] hover:bg-black/10 border border-black/10 font-mono text-xs transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#10B981]" />
                  Mailto
                </a>
              </div>
            </div>
          </div>

          {/* Right Web3Forms Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-white border border-black/10 p-6 sm:p-8 shadow-[0_14px_45px_rgba(11,11,14,0.06)] space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase tracking-wider text-zinc-600 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    placeholder="Recruiter / Engineer Name"
                    className="w-full px-4 py-3 rounded-xl bg-[#F4F4F1] border border-black/12 text-sm focus:outline-none focus:border-[#6366F1] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs uppercase tracking-wider text-zinc-600 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#F4F4F1] border border-black/12 text-sm focus:outline-none focus:border-[#6366F1] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs uppercase tracking-wider text-zinc-600 mb-2"
                >
                  Message / Opportunity Details
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                  placeholder="Tell me about the role, team, or system you're building..."
                  className="w-full px-4 py-3 rounded-xl bg-[#F4F4F1] border border-black/12 text-sm focus:outline-none focus:border-[#6366F1] transition-colors resize-y"
                />
              </div>

              {submitStatus.note && (
                <div
                  className={`rounded-xl px-4 py-3 font-mono text-xs border ${
                    submitStatus.state === 'success'
                      ? 'bg-[#10B981]/12 border-[#10B981]/30 text-[#065F46]'
                      : submitStatus.state === 'error'
                      ? 'bg-red-500/10 border-red-500/30 text-red-700'
                      : 'bg-[#6366F1]/10 border-[#6366F1]/30 text-[#3730A3]'
                  }`}
                >
                  {submitStatus.note}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="font-mono text-[11px] text-zinc-500">
                  {import.meta.env.VITE_WEB3FORMS_KEY
                    ? 'Web3Forms Live Relay Active'
                    : 'Local Demo Mode • Instant Verification'}
                </span>

                <button
                  type="submit"
                  disabled={submitStatus.state === 'submitting'}
                  className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0B0B0E] hover:bg-[#6366F1] text-white font-mono text-xs uppercase tracking-wider font-semibold transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{submitStatus.state === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
