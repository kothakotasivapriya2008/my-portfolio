import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, type FormEvent } from 'react';
import { PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setFormError('Please fill in your name, email address, and message.');
      return;
    }

    setFormError('');
    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName.trim()}`);
    const body = encodeURIComponent(
      `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\n\nMessage:\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 border-t border-slate-800/70">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Links & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-medium text-purple-300">Contact</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Get in Touch
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
              Open to connecting regarding AI &amp; ML projects, web development collaborations, and student opportunities.
            </p>

            <div className="mt-8 space-y-4">
              {/* Email Card */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800/90 bg-[#0B1126]/90 p-4">
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="flex min-w-0 items-center gap-3 text-slate-200 hover:text-white transition-colors"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-500/15 text-purple-300">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-slate-400">Email</span>
                    <span className="block truncate text-sm font-medium text-white">
                      {PROFILE.contact.email}
                    </span>
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#0F1733] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-purple-500/60 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-purple-300" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn Card */}
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800/90 bg-[#0B1126]/90 p-4 hover:border-purple-500/50 transition-colors"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-500/15 text-purple-300">
                    <Linkedin className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">LinkedIn</p>
                    <p className="truncate text-sm font-medium text-white">
                      Kothakota Siva Priya
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400" />
              </a>

              {/* GitHub Card */}
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800/90 bg-[#0B1126]/90 p-4 hover:border-purple-500/50 transition-colors"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-500/15 text-purple-300">
                    <Github className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">GitHub</p>
                    <p className="truncate text-sm font-medium text-white">
                      github.com/kothakotasivapriya2008
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Email Composer */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-800/90 bg-[#0B1126]/90 p-6 sm:p-8"
            >
              <h3 className="font-display text-xl font-semibold text-white">
                Send a Message
              </h3>
              <p className="mt-1.5 text-sm text-slate-400">
                Composes an email directly to {PROFILE.contact.email}.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => {
                      setSenderName(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="Enter your name"
                    className="mt-1.5 w-full rounded-lg border border-slate-700/80 bg-[#070B1A] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-purple-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => {
                      setSenderEmail(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-lg border border-slate-700/80 bg-[#070B1A] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-purple-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Write your message here..."
                  className="mt-1.5 w-full rounded-lg border border-slate-700/80 bg-[#070B1A] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-purple-500 focus:outline-none resize-y"
                />
              </div>

              {formError && (
                <p role="alert" className="mt-3 text-xs font-medium text-rose-300">
                  {formError}
                </p>
              )}

              {submitted && (
                <p role="status" className="mt-3 text-xs font-medium text-purple-300">
                  Your default email application was opened with your pre-filled message.
                </p>
              )}

              <div className="mt-6 flex items-center justify-end">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white hover:from-purple-500 hover:to-indigo-500 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  Compose Email
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
