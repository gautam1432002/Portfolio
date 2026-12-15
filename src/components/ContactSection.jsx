import React, { useState } from 'react';
import { portfolioConfig } from '../data/portfolioConfig';
import { useISTClock } from '../utils/timeUtils';

/**
 * Contact Suite ("05 / CONTACT")
 * Left obsidian info card with live IST clock, Copy Email, and Resume PDF button.
 * Right crisp white validated contact form supporting Web3Forms + mailto fallback confirmation.
 */
export default function ContactSection({ onOpenResume, onNotify }) {
  const istTime = useISTClock();
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioConfig.links.email.address);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = portfolioConfig.links.email.address;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch {}
      document.body.removeChild(ta);
    }
    setCopied(true);
    if (onNotify) onNotify(`Copied ${portfolioConfig.links.email.address} to clipboard`, '#10B981');
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();

    if (!name || !email || !email.includes('@') || !message) {
      setErrorMsg('Please fill in your name, a valid email address, and your message.');
      return;
    }

    setErrorMsg('');
    const web3Key = import.meta.env.VITE_WEB3FORMS_KEY;
    const subj = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Hi Gautam,\n\n${message}\n\nBest,\n${name} (${email})`);
    const mailtoHref = `mailto:${portfolioConfig.links.email.address}?subject=${subj}&body=${body}`;

    if (!web3Key) {
      setConfirmed({
        title: 'Message Prepared!',
        detail: `Thanks ${name}! Your note is formatted and ready to launch in your email client.`,
        mailtoHref,
      });
      if (onNotify) onNotify('Message prepared & ready to send!', '#10B981');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3Key,
          subject: `Portfolio Inquiry from ${name}`,
          from_name: name,
          email,
          message,
        }),
      });
      const json = await res.json();
      if (json.success) {
        setConfirmed({
          title: 'Message Delivered!',
          detail: `Thanks ${name}! Your message has been sent directly to Gautam Verma.`,
          mailtoHref,
        });
        if (onNotify) onNotify('Message delivered via Web3Forms!', '#10B981');
      } else {
        setErrorMsg(json.message || 'Unable to send message right now.');
      }
    } catch {
      setErrorMsg('Network error while sending. You can also copy the email directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      data-header-theme="light"
      className="py-20 sm:py-28 px-4 sm:px-6 bg-[#F4F4F1]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#5C5C66]">
            05 / CONTACT
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight text-[#111113] mt-2">
            Let&apos;s build something reliable.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Obsidian Info Card */}
          <div className="lg:col-span-5 rounded-[28px] bg-[#0E0E10] text-[#F7F7F5] p-7 sm:p-9 flex flex-col justify-between gap-7 shadow-xl">
            <div className="space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/35 font-mono text-xs text-[#34D399]">
                <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                {portfolioConfig.profile.status}
              </span>

              <h3 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
                Looking for a Software Engineer, Backend, or Full-Stack Developer?
              </h3>

              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA]">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-white mt-0.5">
                    {portfolioConfig.profile.location}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA]">
                    Local Time
                  </p>
                  <p className="font-mono text-xs sm:text-sm font-semibold text-[#22D3EE] mt-0.5">
                    {istTime}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn-roll px-4 py-3 rounded-full bg-[#F7F7F5] hover:bg-[#10B981] text-[#0E0E10] text-xs font-bold"
                >
                  <span className="btn-roll-mask">
                    <span className="btn-roll-label">
                      {copied ? 'Copied ✓' : 'Copy Email'}
                    </span>
                    <span className="btn-roll-label btn-roll-label--clone" aria-hidden="true">
                      {copied ? 'Copied ✓' : 'Copy Email'}
                    </span>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="btn-roll px-4 py-3 rounded-full bg-[#5B6BFF] hover:bg-[#4959EB] text-white text-xs font-bold"
                >
                  <span className="btn-roll-mask">
                    <span className="btn-roll-label">Resume PDF</span>
                    <span className="btn-roll-label btn-roll-label--clone" aria-hidden="true">
                      Resume PDF
                    </span>
                  </span>
                </button>
              </div>
              <p className="font-mono text-xs text-[#A1A1AA] text-center sm:text-left pt-1">
                {portfolioConfig.links.email.address}
              </p>
            </div>
          </div>

          {/* Right Clean White Validated Contact Form */}
          <div className="lg:col-span-7 rounded-[28px] bg-white border border-black/10 p-7 sm:p-9 shadow-sm flex flex-col justify-center">
            {!confirmed ? (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#111113]">
                    Send a Message
                  </h3>
                  <p className="text-sm text-[#5C5C66] mt-1">
                    Share a role, project idea, or collaboration note directly.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="f-name"
                      className="block text-xs font-semibold text-[#111113] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="f-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                      placeholder="Alex Rivera"
                      className="w-full px-4 py-3 rounded-xl bg-[#F4F4F1] border border-black/10 text-sm text-[#111113] focus:outline-none focus:border-[#111113]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="f-email"
                      className="block text-xs font-semibold text-[#111113] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="f-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                      placeholder="hiring@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#F4F4F1] border border-black/10 text-sm text-[#111113] focus:outline-none focus:border-[#111113]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="f-msg"
                    className="block text-xs font-semibold text-[#111113] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="f-msg"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                    placeholder="Tell me about the role or project..."
                    className="w-full px-4 py-3 rounded-xl bg-[#F4F4F1] border border-black/10 text-sm text-[#111113] focus:outline-none focus:border-[#111113] resize-none"
                  />
                </div>

                {errorMsg && <p className="font-mono text-xs text-red-600">{errorMsg}</p>}

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[11px] text-[#5C5C66]">
                    Replies within 24 hours
                  </span>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-roll px-7 py-3.5 rounded-full bg-[#111113] hover:bg-[#5B6BFF] text-white text-sm font-semibold disabled:opacity-60"
                  >
                    <span className="btn-roll-mask">
                      <span className="btn-roll-label">
                        {submitting ? 'Sending...' : 'Send Message'}
                      </span>
                      <span className="btn-roll-label btn-roll-label--clone" aria-hidden="true">
                        {submitting ? 'Sending...' : 'Send Message'}
                      </span>
                    </span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="py-8 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#10B981]/15 border border-[#10B981] text-[#059669] flex items-center justify-center text-2xl font-bold">
                  ✓
                </div>
                <h3 className="font-display text-3xl font-bold text-[#111113]">
                  {confirmed.title}
                </h3>
                <p className="text-sm text-[#5C5C66] max-w-md mx-auto">{confirmed.detail}</p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={confirmed.mailtoHref}
                    className="px-6 py-3 rounded-full bg-[#111113] hover:bg-[#5B6BFF] text-white text-xs font-bold transition-colors"
                  >
                    Open Mail App ↗
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setFormState({ name: '', email: '', message: '' });
                      setConfirmed(null);
                    }}
                    className="px-5 py-3 rounded-full bg-[#F4F4F1] hover:bg-[#E4E4DE] text-[#111113] text-xs font-semibold cursor-pointer"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
