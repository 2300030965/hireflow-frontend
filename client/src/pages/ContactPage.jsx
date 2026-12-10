import { useState } from 'react';
import { Mail, MapPin, Phone, Send, Copy, Check } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { contactSupportImg } from '../assets/images';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { SectionReveal } from '../components/SectionReveal';
import { AnimatedInput } from '../components/AnimatedInput';
import { AnimatedButton } from '../components/AnimatedButton';

export const ContactPage = () => {
  const { showSuccess, showError } = useToast();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = async (value, key) => {
    try {
      await navigator.clipboard?.writeText(value);
      setCopiedField(key);
      showSuccess(`Copied ${value} to clipboard.`);
      setTimeout(() => setCopiedField(null), 1800);
    } catch (_err) {
      showError('Unable to copy to clipboard.');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      showError('Please fill out your name, email, and message.');
      return;
    }
    setSubmitted(true);
    showSuccess('Your inquiry has been noted. You can also reach us directly via email.');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
        <SectionReveal variant="slideRight" className="space-y-6">
          <div>
            <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-[#5145CD] dark:bg-indigo-500/20 dark:text-indigo-300">
              Get in Touch
            </span>
            <h1 className="mt-3 text-3xl font-extrabold text-[#111827] dark:text-white">
              Contact HireFlow Support
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Have questions about recruiter onboarding, internship postings, or account access? Reach out to
              our platform team.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-2 shadow-soft dark:border-slate-800 dark:bg-slate-900">
            <ImageWithFallback
              src={contactSupportImg}
              alt="HireFlow support messaging illustration"
              className="w-full rounded-xl object-contain"
            />
          </div>

          <div className="space-y-3">
            {[
              { key: 'email', icon: Mail, label: 'Email Support', value: 'support@hireflow.dev', copyable: true },
              { key: 'phone', icon: Phone, label: 'Phone Line', value: '+1 (555) 010-2026', copyable: true },
              { key: 'location', icon: MapPin, label: 'Headquarters', value: 'San Francisco, CA & Remote Worldwide', copyable: false },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.key}
                  className="card flex items-center justify-between gap-3 p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-[#5145CD] dark:bg-indigo-500/20 dark:text-indigo-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{item.label}</p>
                      <p className="text-sm font-semibold text-[#111827] dark:text-white">{item.value}</p>
                    </div>
                  </div>
                  {item.copyable && (
                    <button
                      type="button"
                      onClick={() => handleCopy(item.value, item.key)}
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-[#5145CD] dark:hover:bg-slate-800"
                      aria-label={`Copy ${item.label}`}
                    >
                      {copiedField === item.key ? (
                        <Check className="h-4 w-4 text-[#16A34A]" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </SectionReveal>

        <SectionReveal variant="slideLeft">
          <form onSubmit={handleSubmit} className="card space-y-4 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#111827] dark:text-white">Send a Message</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Our platform team typically responds within one business day.
            </p>

            <AnimatedInput
              id="contact-name"
              label="Your Name"
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Jane Doe"
              required
            />

            <AnimatedInput
              id="contact-email"
              label="Email Address"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="jane@example.com"
              required
            />

            <AnimatedInput
              id="contact-subject"
              label="Subject"
              type="text"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              placeholder="Recruiter verification inquiry"
            />

            <AnimatedInput
              id="contact-message"
              label="Message"
              as="textarea"
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="How can we help?"
              required
            />

            <AnimatedButton type="submit" className="w-full">
              <Send className="h-4 w-4" />
              Send Inquiry
            </AnimatedButton>

            {submitted && (
              <p className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-medium text-[#16A34A] dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-300">
                Thanks for reaching out! Our team reviews support inquiries within one business day.
              </p>
            )}
          </form>
        </SectionReveal>
      </div>
    </div>
  );
};
