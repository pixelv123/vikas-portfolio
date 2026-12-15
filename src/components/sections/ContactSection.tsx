import { useMemo, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Instagram,
  Linkedin,
  Mail,
  RefreshCw,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { PROFILE, SOCIAL_CHANNELS } from '../../data/profile';
import type { SocialChannel } from '../../types/portfolio';
import { LiquidGlassCard } from '../ui/LiquidGlassCard';

const CHANNEL_ICONS: Record<SocialChannel['id'], typeof Mail> = {
  email: Mail,
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  'instagram-crewup': Instagram,
};

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  humanCheck?: string;
}

function generateChallenge() {
  const a = Math.floor(Math.random() * 7) + 2;
  const b = Math.floor(Math.random() * 7) + 2;
  return { a, b, answer: a + b };
}

export function ContactSection() {
  const mountedAtRef = useRef<number>(Date.now());
  const lastSubmitAtRef = useRef<number>(0);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [humanInput, setHumanInput] = useState('');
  const [challenge, setChallenge] = useState(generateChallenge);

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitBanner, setSubmitBanner] = useState<{
    type: 'success' | 'info' | 'error';
    text: string;
  } | null>(null);

  const emailPattern = useMemo(() => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, []);

  const refreshChallenge = () => {
    setChallenge(generateChallenge());
    setHumanInput('');
    setErrors((prev) => ({ ...prev, humanCheck: undefined }));
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter at least 2 characters for your name.';
    }
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject (at least 3 characters).';
    }
    if (message.trim().length < 15) {
      nextErrors.message = 'Please write a message of at least 15 characters.';
    }
    if (Number(humanInput.trim()) !== challenge.answer) {
      nextErrors.humanCheck = 'Verification sum did not match. Please try again.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitBanner(null);

    // 1. Honeypot spam trap
    if (honeypot.trim().length > 0) {
      setSubmitBanner({
        type: 'info',
        text: 'Submission ignored by spam protection.',
      });
      return;
    }

    // 2. Minimum interaction time & cooldown spam guard
    const now = Date.now();
    if (now - mountedAtRef.current < 2000) {
      setSubmitBanner({
        type: 'error',
        text: 'Submitted too quickly. Please take a moment and try again.',
      });
      return;
    }
    if (now - lastSubmitAtRef.current < 8000) {
      setSubmitBanner({
        type: 'error',
        text: 'Please wait a few seconds before sending another message.',
      });
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    lastSubmitAtRef.current = now;

    try {
      if (PROFILE.contactFormEndpoint) {
        const controller = new AbortController();
        const timeoutId = window.setTimeout(() => controller.abort(), 10000);
        const isWeb3Forms = PROFILE.contactFormEndpoint.includes('web3forms.com');
        const requestBody = isWeb3Forms && PROFILE.web3formsAccessKey
          ? {
              access_key: PROFILE.web3formsAccessKey,
              name: name.trim(),
              email: email.trim(),
              subject: subject.trim(),
              from_name: `${PROFILE.name} Portfolio`,
              message: message.trim(),
              botcheck: false,
            }
          : {
              name: name.trim(),
              email: email.trim(),
              subject: subject.trim(),
              _subject: `[Portfolio] ${subject.trim()}`,
              message: message.trim(),
            };

        let res: Response;
        try {
          res = await fetch(PROFILE.contactFormEndpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            signal: controller.signal,
            body: JSON.stringify(requestBody),
          });
        } finally {
          window.clearTimeout(timeoutId);
        }

        const payload = (await res.json().catch(() => null)) as
          | { success?: boolean | string; message?: string }
          | null;

        if (!res.ok || payload?.success === false || payload?.success === 'false') {
          const msg = String(payload?.message || '');
          if (/activat/i.test(msg)) {
            setSubmitBanner({
              type: 'info',
              text: 'Activation required: Please check your Gmail inbox for the confirmation link and activate the form once.',
            });
            return;
          }
          throw new Error(msg || 'Request failed');
        }

        setSubmitBanner({
          type: 'success',
          text: 'Your message has been sent successfully. Thank you for reaching out!',
        });
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        refreshChallenge();
      } else {
        setSubmitBanner({
          type: 'info',
          text: 'Form validation and spam checks passed! Email delivery is not wired yet — add your Formspree or Web3Forms URL to PROFILE.contactFormEndpoint in src/data/profile.ts to receive live submissions.',
        });
      }
    } catch (err) {
      const isTimeout = err instanceof DOMException && err.name === 'AbortError';
      setSubmitBanner({
        type: 'error',
        text: isTimeout
          ? 'Request timed out. Please check your internet connection and try again.'
          : 'Could not reach the form endpoint right now. Please try again later or use a verified social link.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
            06 · Let&apos;s Connect
          </p>
          <h2
            id="contact-heading"
            className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl"
          >
            Start a conversation.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
            Whether it&apos;s collaborating on a product idea, discussing Android/Web/AI engineering, or sharing feedback — feel free to reach out.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Social & Email Placeholders */}
          <div className="space-y-4 lg:col-span-5">
            <LiquidGlassCard className="p-6">
              <h3 className="text-base font-semibold text-zinc-950 dark:text-white">
                Direct Channels
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                Verified links are loaded from <code className="text-zinc-800 dark:text-zinc-200">src/data/profile.ts</code>. Empty slots show transparent placeholders so no broken links appear.
              </p>

              <div className="mt-5 space-y-3">
                {SOCIAL_CHANNELS.map((channel) => {
                  const Icon = CHANNEL_ICONS[channel.id];
                  const isConfigured = Boolean(channel.url);

                  if (isConfigured && channel.url) {
                    const href =
                      channel.id === 'email' && !channel.url.startsWith('mailto:')
                        ? `mailto:${channel.url}`
                        : channel.url;
                    return (
                      <a
                        key={channel.id}
                        href={href}
                        target={channel.id === 'email' ? undefined : '_blank'}
                        rel={channel.id === 'email' ? undefined : 'noopener noreferrer'}
                        className="liquid-glass-subtle flex items-center justify-between rounded-2xl p-3.5 transition-all hover:-translate-y-0.5 hover:border-zinc-900/25 dark:hover:border-white/25"
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                              {channel.label}
                            </p>
                            <p className="text-sm font-medium text-zinc-950 dark:text-white">
                              {channel.displayValue ?? channel.url}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                      </a>
                    );
                  }

                  return (
                    <div
                      key={channel.id}
                      className="flex items-center justify-between rounded-2xl border border-dashed border-zinc-900/15 bg-white/35 p-3.5 dark:border-white/15 dark:bg-white/[0.02]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-900/10 bg-white/70 text-zinc-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-400">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                            {channel.label}
                          </p>
                          <p className="text-xs text-zinc-600 dark:text-zinc-400">
                            {channel.placeholderHandle}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                        Placeholder
                      </span>
                    </div>
                  );
                })}
              </div>
            </LiquidGlassCard>

            <LiquidGlassCard className="p-5" delay={0.08}>
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-4.5 w-4.5 shrink-0 text-zinc-800 dark:text-zinc-200" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Protected with honeypot bot filtering, submission rate guards, and human verification — without intrusive third-party trackers.
                </p>
              </div>
            </LiquidGlassCard>
          </div>

          {/* Right: Validated Contact Form */}
          <LiquidGlassCard className="p-6 sm:p-8 lg:col-span-7" delay={0.1}>
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Honeypot anti-spam trap */}
              <div className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                <label htmlFor="company_website">Company Website</label>
                <input
                  id="company_website"
                  name="company_website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Enter your name"
                    className="w-full rounded-2xl border border-zinc-900/12 bg-white/70 px-4 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none dark:border-white/12 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-white"
                  />
                  {errors.name && (
                    <p id="contact-name-error" role="alert" className="mt-1 text-xs text-zinc-800 dark:text-zinc-200">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-zinc-900/12 bg-white/70 px-4 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none dark:border-white/12 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-white"
                  />
                  {errors.email && (
                    <p id="contact-email-error" role="alert" className="mt-1 text-xs text-zinc-800 dark:text-zinc-200">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                  }}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Project idea, collaboration, or hello"
                  className="w-full rounded-2xl border border-zinc-900/12 bg-white/70 px-4 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none dark:border-white/12 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-white"
                />
                {errors.subject && (
                  <p id="contact-subject-error" role="alert" className="mt-1 text-xs text-zinc-800 dark:text-zinc-200">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Message
                  </label>
                  <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    {message.length}/1000
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  maxLength={1000}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Tell me a little about what you'd like to discuss..."
                  className="w-full resize-y rounded-2xl border border-zinc-900/12 bg-white/70 px-4 py-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none dark:border-white/12 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-white"
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="mt-1 text-xs text-zinc-800 dark:text-zinc-200">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Lightweight Spam Verification */}
              <div className="liquid-glass-subtle flex flex-col gap-3 rounded-2xl p-3.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                  <label
                    htmlFor="contact-human-check"
                    className="text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Spam Check: What is {challenge.a} + {challenge.b}?
                  </label>
                  <button
                    type="button"
                    onClick={refreshChallenge}
                    aria-label="Generate a new verification sum"
                    className="rounded-full p-1 text-zinc-500 transition-colors hover:bg-zinc-900/10 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <input
                  id="contact-human-check"
                  type="text"
                  inputMode="numeric"
                  required
                  value={humanInput}
                  onChange={(e) => {
                    setHumanInput(e.target.value);
                    if (errors.humanCheck) setErrors((prev) => ({ ...prev, humanCheck: undefined }));
                  }}
                  aria-invalid={Boolean(errors.humanCheck)}
                  placeholder="Answer"
                  className="w-24 rounded-xl border border-zinc-900/15 bg-white/80 px-3 py-1.5 text-center text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:focus:border-white"
                />
              </div>
              {errors.humanCheck && (
                <p role="alert" className="text-xs text-zinc-800 dark:text-zinc-200">
                  {errors.humanCheck}
                </p>
              )}

              {submitBanner && (
                <div
                  role="status"
                  className="liquid-glass-subtle flex items-start gap-2.5 rounded-2xl border border-zinc-900/15 p-3.5 text-xs leading-relaxed text-zinc-800 dark:border-white/15 dark:text-zinc-200"
                >
                  {submitBanner.type === 'error' ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{submitBanner.text}</span>
                </div>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-sm font-medium text-white transition-all hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 sm:w-auto"
                >
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          </LiquidGlassCard>
        </div>
      </div>
    </section>
  );
}
