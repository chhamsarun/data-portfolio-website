import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Info, Mail, MapPin, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SocialLinks } from './SocialLinks';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const { contact, personal } = portfolioData;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedNote, setSubmittedNote] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmittedNote(false);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmittedNote(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API may be restricted in some browser contexts; mailto link remains available.
    }
  };

  const mailtoDraftHref = `mailto:${personal.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${name.trim() || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `${message.trim()}\n\nReply-To: ${email.trim()}`
  )}`;

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl border-t border-zinc-800/80 px-4 py-20 sm:px-6 lg:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
      >
        <div className="mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-sky-400">
            07 // Contact
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {contact.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-400 sm:text-base">
            {contact.subtitle}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Info */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-zinc-800/90 bg-[#111622] p-5">
              <div className="flex items-start justify-between gap-3">
                <a
                  href={`mailto:${personal.email}`}
                  className="flex items-center gap-3.5 group min-w-0"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 text-sky-400 group-hover:bg-sky-400 group-hover:text-[#090B10] transition-colors">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase text-zinc-500">
                      Email
                    </p>
                    <p className="truncate text-sm font-semibold text-white group-hover:text-sky-400 transition-colors sm:text-base">
                      {personal.email}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#090B10] px-2.5 py-1.5 font-mono text-xs text-zinc-300 hover:border-sky-400/50 hover:text-sky-400 transition-colors"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-800/90 bg-[#111622] p-5">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 text-sky-400">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase text-zinc-500">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-white sm:text-base">
                    {personal.currentLocation}
                  </p>
                  <p className="text-xs text-zinc-400">
                    {personal.university}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-800/90 bg-[#111622] p-5">
              <p className="mb-3 font-mono text-[11px] uppercase text-zinc-500">
                Social Profiles
              </p>
              <SocialLinks showLabels />
            </div>
          </div>

          {/* Contact Form (No Backend Notice) */}
          <div className="rounded-2xl border border-zinc-800/90 bg-[#111622] p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-sm font-medium text-zinc-200"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-zinc-800 bg-[#090B10] px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-sm font-medium text-zinc-200"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-zinc-800 bg-[#090B10] px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-sm font-medium text-zinc-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  className="w-full resize-y rounded-xl border border-zinc-800 bg-[#090B10] px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-6 py-3 text-sm font-semibold text-[#090B10] hover:bg-sky-300 transition-colors"
                >
                  <span>Send Message</span>
                  <Send className="h-4 w-4" />
                </button>
              </div>

              {/* Honest No-Backend Notice */}
              <div className="flex items-start gap-2.5 rounded-xl border border-zinc-800 bg-[#090B10]/80 p-3.5 text-xs leading-relaxed text-zinc-400">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>{contact.formNotice}</span>
              </div>

              {submittedNote && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border border-sky-400/35 bg-sky-400/10 p-4 text-sm text-zinc-200"
                >
                  <p className="font-semibold text-sky-300">
                    Form validated locally — no backend is configured yet.
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                    This static site does not transmit form submissions automatically. You can send your message directly using your email app:
                  </p>
                  <a
                    href={mailtoDraftHref}
                    className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-sky-400 underline underline-offset-4 hover:text-sky-300"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Open pre-filled email to {personal.email}</span>
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
