import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  Mail,
  Send,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  Loader2,
  ExternalLink,
} from 'lucide-react';
import { FaGithub, FaLinkedinIn, FaFacebookF, FaInstagram } from 'react-icons/fa';
import { PROFILE, SOCIAL_LINKS, SocialLink } from '../data/portfolio';
import { SectionHeading } from './ui/SectionHeading';
import { MagneticWrapper } from './ui/MagneticWrapper';

interface ContactProps {
  onSocialClick: (social: SocialLink) => void;
  onNotify: (title: string, description: string, variant?: 'info' | 'success') => void;
}

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_FORM: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() ?? '';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim() ?? '';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() ?? '';

const isEmailJsConfigured = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY
);

export function Contact({ onSocialClick, onNotify }: ContactProps) {
  const [form, setForm] = useState<FormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject (at least 3 characters).';
    }

    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'loading') return;

    setFeedback('');

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (!isEmailJsConfigured) {
      setStatus('error');
      setFeedback(
        `Direct form sending requires EmailJS credentials in .env. You can still reach ${PROFILE.email} directly using the email button below.`
      );
      return;
    }

    try {
      setStatus('loading');
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          reply_to: form.email.trim(),
          to_email: PROFILE.email,
          subject: form.subject.trim(),
          message: form.message.trim(),
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );

      setStatus('success');
      setFeedback(
        `Message delivered! Thank you for reaching out — your note has been sent to ${PROFILE.email}.`
      );
      setForm(INITIAL_FORM);
      setErrors({});
    } catch {
      setStatus('error');
      setFeedback(
        `We couldn't send your message right now. Please try again in a moment or email ${PROFILE.email} directly.`
      );
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject.trim() || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleCopy = async (social: SocialLink) => {
    try {
      await navigator.clipboard.writeText(social.displayValue);
      setCopiedId(social.id);
      onNotify(
        `${social.label} copied`,
        `Copied ${social.displayValue} to clipboard.`,
        'success'
      );
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      onNotify('Copy unavailable', social.displayValue, 'info');
    }
  };

  const renderIcon = (id: SocialLink['id']) => {
    if (id === 'github') return <FaGithub className="h-5 w-5" />;
    if (id === 'linkedin') return <FaLinkedinIn className="h-5 w-5" />;
    if (id === 'facebook') return <FaFacebookF className="h-5 w-5" />;
    if (id === 'instagram') return <FaInstagram className="h-5 w-5" />;
    return <Mail className="h-5 w-5" />;
  };

  return (
    <section id="contact" className="relative z-10 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Create Something"
          highlight="Amazing."
          description="Have an idea, an opportunity, or an interesting project? I'd love to connect and explore what we can build together."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 items-start">
          {/* Left Contact Channels */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6 border border-violet-500/20 light:border-slate-200/90">
              <div>
                <h3 className="font-display text-xl font-bold text-white light:text-slate-900">
                  Direct Channels
                </h3>
                <p className="mt-2 text-sm text-slate-400 light:text-slate-600 leading-relaxed">
                  Reach out directly via email or connect on GitHub, LinkedIn, Facebook, and Instagram.
                </p>
              </div>

              <div className="space-y-3.5">
                {SOCIAL_LINKS.map((social) => {
                  const isMail = social.href?.startsWith('mailto:') ?? false;
                  const accessibleLabel =
                    social.id === 'email'
                      ? `Email ${PROFILE.fullName}`
                      : `${PROFILE.fullName} on ${social.label}`;

                  return (
                    <div
                      key={social.id}
                      className="group flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] light:border-slate-200 bg-[#050816]/65 light:bg-slate-50/90 p-4 hover:border-violet-500/45 transition-colors"
                    >
                      {social.href ? (
                        <a
                          href={social.href}
                          target={isMail ? undefined : '_blank'}
                          rel={isMail ? undefined : 'noopener noreferrer'}
                          aria-label={accessibleLabel}
                          className="flex items-center gap-3.5 min-w-0 text-left flex-1"
                        >
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 light:border-violet-200 bg-violet-500/15 light:bg-violet-50 text-violet-300 light:text-violet-700 group-hover:scale-105 group-hover:border-sky-400/50 light:group-hover:border-violet-400 transition-all">
                            {renderIcon(social.id)}
                          </div>
                          <div className="min-w-0">
                            <span className="block text-sm font-semibold text-white light:text-slate-900">
                              {social.label}
                            </span>
                            <p className="truncate text-xs sm:text-sm text-slate-400 light:text-slate-600 mt-0.5">
                              {social.displayValue}
                            </p>
                          </div>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onSocialClick(social)}
                          aria-label={accessibleLabel}
                          className="flex items-center gap-3.5 min-w-0 text-left flex-1 cursor-pointer"
                        >
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 light:border-violet-200 bg-violet-500/15 light:bg-violet-50 text-violet-300 light:text-violet-700 group-hover:scale-105 group-hover:border-sky-400/50 light:group-hover:border-violet-400 transition-all">
                            {renderIcon(social.id)}
                          </div>
                          <div className="min-w-0">
                            <span className="block text-sm font-semibold text-white light:text-slate-900">
                              {social.label}
                            </span>
                            <p className="truncate text-xs sm:text-sm text-slate-400 light:text-slate-600 mt-0.5">
                              {social.displayValue}
                            </p>
                          </div>
                        </button>
                      )}

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCopy(social)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 light:border-slate-200 bg-white/[0.04] light:bg-white text-slate-400 light:text-slate-600 hover:text-white light:hover:text-violet-700 hover:border-violet-400/40 transition-colors cursor-pointer"
                          aria-label={`Copy ${social.label}`}
                          title={`Copy ${social.label}`}
                        >
                          {copiedId === social.id ? (
                            <Check className="h-3.5 w-3.5 text-emerald-400 light:text-emerald-600" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>

                        {social.href && (
                          <a
                            href={social.href}
                            target={isMail ? undefined : '_blank'}
                            rel={isMail ? undefined : 'noopener noreferrer'}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 light:border-slate-200 bg-white/[0.04] light:bg-white text-slate-400 light:text-slate-600 hover:text-white light:hover:text-violet-700 hover:border-violet-400/40 transition-colors"
                            aria-label={`Open ${accessibleLabel}`}
                            title={`Open ${social.label}`}
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5 border border-violet-500/20 light:border-slate-200/90"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium uppercase tracking-wider text-slate-300 light:text-slate-700 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full rounded-xl border bg-[#050816]/75 light:bg-slate-50 px-4 py-3 text-sm text-white light:text-slate-900 placeholder-slate-500 light:placeholder-slate-400 outline-none transition-all ${
                      errors.name
                        ? 'border-rose-500/70 focus:border-rose-400'
                        : 'border-white/10 light:border-slate-200 focus:border-violet-500 focus:shadow-[0_0_20px_rgba(139,92,246,0.22)]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400 light:text-rose-600">{errors.name}</p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium uppercase tracking-wider text-slate-300 light:text-slate-700 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full rounded-xl border bg-[#050816]/75 light:bg-slate-50 px-4 py-3 text-sm text-white light:text-slate-900 placeholder-slate-500 light:placeholder-slate-400 outline-none transition-all ${
                      errors.email
                        ? 'border-rose-500/70 focus:border-rose-400'
                        : 'border-white/10 light:border-slate-200 focus:border-violet-500 focus:shadow-[0_0_20px_rgba(139,92,246,0.22)]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400 light:text-rose-600">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium uppercase tracking-wider text-slate-300 light:text-slate-700 mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, subject: e.target.value }));
                    if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                  }}
                  placeholder="Project collaboration or opportunity"
                  aria-invalid={Boolean(errors.subject)}
                  className={`w-full rounded-xl border bg-[#050816]/75 light:bg-slate-50 px-4 py-3 text-sm text-white light:text-slate-900 placeholder-slate-500 light:placeholder-slate-400 outline-none transition-all ${
                    errors.subject
                      ? 'border-rose-500/70 focus:border-rose-400'
                      : 'border-white/10 light:border-slate-200 focus:border-violet-500 focus:shadow-[0_0_20px_rgba(139,92,246,0.22)]'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400 light:text-rose-600">{errors.subject}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium uppercase tracking-wider text-slate-300 light:text-slate-700 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Tell me about your idea, project, or how we can work together..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full resize-none rounded-xl border bg-[#050816]/75 light:bg-slate-50 px-4 py-3 text-sm text-white light:text-slate-900 placeholder-slate-500 light:placeholder-slate-400 outline-none transition-all ${
                    errors.message
                      ? 'border-rose-500/70 focus:border-rose-400'
                      : 'border-white/10 light:border-slate-200 focus:border-violet-500 focus:shadow-[0_0_20px_rgba(139,92,246,0.22)]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400 light:text-rose-600">{errors.message}</p>
                )}
              </div>

              {/* Submission Feedback */}
              {feedback && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`rounded-2xl border p-4 space-y-3 text-sm ${
                    status === 'success'
                      ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200 light:text-emerald-800'
                      : 'border-rose-500/35 bg-rose-500/10 text-rose-200 light:text-rose-800'
                  }`}
                  role="status"
                >
                  <div className="flex items-start gap-3">
                    {status === 'success' ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-400 light:text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="h-5 w-5 text-rose-400 light:text-rose-600 shrink-0 mt-0.5" />
                    )}
                    <p className="leading-relaxed">{feedback}</p>
                  </div>

                  {status === 'error' && (
                    <div className="pl-8">
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-2 rounded-lg border border-white/15 light:border-slate-300 bg-white/10 light:bg-white px-3.5 py-1.5 text-xs font-semibold text-white light:text-slate-900 hover:bg-white/15 light:hover:bg-slate-100 transition-colors"
                      >
                        <Mail className="h-3.5 w-3.5 text-violet-300 light:text-violet-600" />
                        <span>Send via Email App</span>
                      </a>
                    </div>
                  )}
                </motion.div>
              )}

              <MagneticWrapper strength={0.14} className="w-full">
                <motion.button
                  type="submit"
                  disabled={status === 'loading'}
                  whileHover={{ scale: status === 'loading' ? 1 : 1.015 }}
                  whileTap={{ scale: status === 'loading' ? 1 : 0.985 }}
                  className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-sky-500 px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_0_26px_rgba(139,92,246,0.4)] hover:shadow-[0_0_34px_rgba(56,189,248,0.45)] disabled:opacity-65 disabled:cursor-not-allowed transition-all cursor-pointer"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>
              </MagneticWrapper>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
