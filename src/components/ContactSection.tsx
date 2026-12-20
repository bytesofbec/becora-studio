import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Copy, Mail, Send } from 'lucide-react';
import { studioConfig } from '../config/studio';
import { services } from '../data/services';
import { MagneticButton } from './MagneticButton';
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from '../lib/motion';

interface ContactSectionProps {
  selectedService?: string;
}

interface FormState {
  name: string;
  businessName: string;
  email: string;
  service: string;
  budget: string;
  timeline: string;
  description: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  service?: string;
  description?: string;
}

const budgetOptions = [
  'Under ₹25,000 / $300',
  '₹25,000 – ₹75,000 / $300 – $900',
  '₹75,000 – ₹1,50,000 / $900 – $1,800',
  '₹1,50,000+ / $1,800+',
  'Not sure yet — open to guidance',
];

const timelineOptions = [
  'As soon as possible (2–4 weeks)',
  '1–2 months',
  '2–3 months',
  'Flexible / Exploring scope',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({ selectedService }: ContactSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const [form, setForm] = useState<FormState>({
    name: '',
    businessName: '',
    email: '',
    service: selectedService || services[0].title,
    budget: budgetOptions[1],
    timeline: timelineOptions[1],
    description: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'sent' | 'fallback_ready' | 'error'
  >('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.service.trim()) {
      nextErrors.service = 'Please select a service.';
    }
    if (!form.description.trim() || form.description.trim().length < 15) {
      nextErrors.description = 'Please share a brief description (at least 15 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildBriefText = () => {
    return [
      `New Project Enquiry — ${studioConfig.brandName}`,
      `Name: ${form.name.trim()}`,
      `Business: ${form.businessName.trim() || 'Individual / Not specified'}`,
      `Email: ${form.email.trim()}`,
      `Service Required: ${form.service}`,
      `Budget Range: ${form.budget}`,
      `Expected Timeline: ${form.timeline}`,
      ``,
      `Project Description:`,
      form.description.trim(),
    ].join('\n');
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Project Enquiry: ${form.service} — ${form.businessName.trim() || form.name.trim()}`
    );
    const body = encodeURIComponent(buildBriefText());
    return `mailto:${studioConfig.contactEmail}?subject=${subject}&body=${body}`;
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Real Formspree submission when configured
    if (studioConfig.formspreeEndpoint) {
      setStatus('submitting');
      setStatusMessage('');
      try {
        const res = await fetch(studioConfig.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: form.name.trim(),
            businessName: form.businessName.trim(),
            email: form.email.trim(),
            service: form.service,
            budget: form.budget,
            timeline: form.timeline,
            description: form.description.trim(),
          }),
        });

        if (res.ok) {
          setStatus('sent');
          setStatusMessage(
            'Your project enquiry has been delivered. Rebecca will review your brief and reply directly.'
          );
          setForm((prev) => ({ ...prev, name: '', businessName: '', email: '', description: '' }));
        } else {
          setStatus('error');
          setStatusMessage(
            'The form provider could not process this request right now. Please use the email fallback or copy your brief below.'
          );
        }
      } catch {
        setStatus('error');
        setStatusMessage(
          'Network error while sending the form. Please use the email fallback or copy your brief below.'
        );
      }
      return;
    }

    // Honest fallback when no form backend endpoint is configured
    setStatus('fallback_ready');
    if (studioConfig.contactEmail) {
      setStatusMessage(
        'Direct form endpoint is not configured in this environment. Use the button below to open your pre-filled email draft, or copy the brief.'
      );
      window.location.href = buildMailtoHref();
    } else {
      setStatusMessage(
        'No form endpoint or studio email is configured in environment variables yet. Your structured brief is validated and ready to copy or send via LinkedIn.'
      );
    }
  };

  const inputClasses =
    'mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)]/85 px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--muted)] transition-colors focus:border-[var(--accent)] focus:outline-none';

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left column */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
              06 · Start a Project
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.08] tracking-tight text-[var(--ink)] sm:text-5xl">
              Have something in mind? Let&apos;s make it happen.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[var(--ink-secondary)]">
              Share a quick overview of what you&apos;re building, your timeline, and what kind of
              support you need. Every enquiry goes directly to Rebecca Mathews.
            </p>

            <div className="mt-8 space-y-4 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
                How enquiries work
              </p>
              <ul className="space-y-3 text-sm text-[var(--ink-secondary)]">
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  Tell us your goal, rough budget, and preferred timeline.
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  We review feasibility and reply with clear next steps—no pushy sales calls.
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  Prefer LinkedIn? Reach out directly at{' '}
                  <a
                    href={studioConfig.founderLinkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[var(--accent)] underline-offset-4 hover:text-[var(--ink)]"
                  >
                    Rebecca Mathews
                  </a>
                  .
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Right column: Enquiry Form */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.65, delay: 0.1, ease: EDITORIAL_EASE }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-3xl p-6 shadow-warm dark:shadow-warm-dark sm:p-9"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="enquiry-name" className="block text-xs font-medium text-[var(--ink)]">
                    Name <span className="text-[var(--accent)]">*</span>
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className={inputClasses}
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-terracotta dark:text-amber-warm">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="enquiry-business" className="block text-xs font-medium text-[var(--ink)]">
                    Business name
                  </label>
                  <input
                    id="enquiry-business"
                    type="text"
                    value={form.businessName}
                    onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                    placeholder="Company or brand (optional)"
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label htmlFor="enquiry-email" className="block text-xs font-medium text-[var(--ink)]">
                    Email <span className="text-[var(--accent)]">*</span>
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    className={inputClasses}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-terracotta dark:text-amber-warm">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="enquiry-service" className="block text-xs font-medium text-[var(--ink)]">
                    Service required <span className="text-[var(--accent)]">*</span>
                  </label>
                  <select
                    id="enquiry-service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className={inputClasses}
                  >
                    {services.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Multiple Services / Full Digital Partner">
                      Multiple Services / Full Digital Partner
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor="enquiry-budget" className="block text-xs font-medium text-[var(--ink)]">
                    Budget range
                  </label>
                  <select
                    id="enquiry-budget"
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    className={inputClasses}
                  >
                    {budgetOptions.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enquiry-timeline" className="block text-xs font-medium text-[var(--ink)]">
                    Expected timeline
                  </label>
                  <select
                    id="enquiry-timeline"
                    value={form.timeline}
                    onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                    className={inputClasses}
                  >
                    {timelineOptions.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="enquiry-description" className="block text-xs font-medium text-[var(--ink)]">
                  Project description <span className="text-[var(--accent)]">*</span>
                </label>
                <textarea
                  id="enquiry-description"
                  rows={4}
                  required
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Tell us what you want to build, the problem you're solving, or links to any existing site..."
                  className={inputClasses}
                  aria-invalid={Boolean(errors.description)}
                />
                {errors.description && (
                  <p className="mt-1.5 text-xs text-terracotta dark:text-amber-warm">
                    {errors.description}
                  </p>
                )}
              </div>

              {/* Status Feedback (never fake success) */}
              {status !== 'idle' && (
                <div
                  role="status"
                  className={`mt-5 rounded-2xl border p-4 text-sm ${
                    status === 'sent'
                      ? 'border-emerald-600/30 bg-emerald-500/10 text-[var(--ink)]'
                      : 'border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink)]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {status === 'sent' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                    )}
                    <div className="space-y-2.5">
                      <p className="leading-relaxed">{statusMessage}</p>
                      {(status === 'fallback_ready' || status === 'error') && (
                        <div className="flex flex-wrap gap-2.5">
                          {studioConfig.contactEmail && (
                            <a
                              href={buildMailtoHref()}
                              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-4 py-1.5 text-xs font-medium text-[var(--bg)]"
                            >
                              <Mail className="h-3.5 w-3.5" />
                              Open email client
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={handleCopyBrief}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-1.5 text-xs font-medium text-[var(--ink)]"
                          >
                            <Copy className="h-3.5 w-3.5" />
                            {copied ? 'Brief copied!' : 'Copy structured brief'}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <p className="font-mono text-[11px] text-[var(--muted)]">
                  {studioConfig.formspreeEndpoint
                    ? 'Connected to live enquiry delivery'
                    : 'Configured for mailto / structured brief handoff'}
                </p>

                <MagneticButton
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-7 py-3.5 text-sm font-medium text-[var(--bg)] transition-colors hover:bg-[var(--accent)] hover:text-ivory disabled:opacity-60"
                >
                  {status === 'submitting' ? 'Sending...' : 'Send project enquiry'}
                  <Send className="h-4 w-4" />
                </MagneticButton>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
