import { useState, useRef } from 'react';
import {
  Mail, Phone, MapPin, Clock, Send, CheckCircle,
  AlertCircle, Globe, MessageSquare, Zap
} from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

interface FormData {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
  service?: string;
}

const services = [
  'Web Development',
  'Mobile App Development',
  'AI & Machine Learning',
  'Cloud & DevOps',
  'UI/UX Design',
  'Security & Compliance',
  'Other / Not Sure',
];

const budgets = [
  'Under $10K',
  '$10K – $50K',
  '$50K – $150K',
  '$150K – $500K',
  '$500K+',
];

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@nexacode.dev',
    href: 'mailto:hello@nexacode.dev',
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10',
    border: 'border-indigo-500/20',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+1 (555) 234-5678',
    href: 'tel:+15552345678',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
  },
  {
    icon: MapPin,
    label: 'HQ',
    value: '123 Tech Avenue, San Francisco, CA 94102',
    href: '#',
    color: 'text-rose-400',
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/20',
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Mon–Fri: 9AM – 6PM PST',
    href: '#',
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/20',
  },
];

const faqs = [
  {
    q: 'How quickly can you start?',
    a: 'Most projects kick off within 2 weeks of contract signing. For urgent projects, we can mobilize a team in as little as 3 business days.',
  },
  {
    q: 'Do you work with early-stage startups?',
    a: 'Absolutely. We love helping startups go from 0 to 1. We offer flexible engagement models designed for pre-seed to Series B companies.',
  },
  {
    q: 'How do you handle intellectual property?',
    a: 'All code and design assets are 100% yours upon final payment. We include IP assignment clauses in every contract — no exceptions.',
  },
  {
    q: 'Do you offer post-launch support?',
    a: 'Yes. We offer tiered support plans including 24/7 incident response, monthly retainers, and ongoing feature development partnerships.',
  },
];

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }
  if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!data.service) {
    errors.service = 'Please select a service.';
  }
  if (!data.message.trim() || data.message.trim().length < 20) {
    errors.message = 'Message must be at least 20 characters.';
  }
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    service: '',
    budget: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (touched[name as keyof FormData]) {
      const newErrors = validate({ ...form, [name]: value });
      setErrors((prev) => ({ ...prev, [name]: newErrors[name as keyof FormErrors] }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const newErrors = validate(form);
    setErrors((prev) => ({ ...prev, [name]: newErrors[name as keyof FormErrors] }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const allTouched = Object.keys(form).reduce(
      (acc, k) => ({ ...acc, [k]: true }),
      {} as Record<keyof FormData, boolean>
    );
    setTouched(allTouched);

    const newErrors = validate(form);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    setStatus('submitting');
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1800));
    setStatus('success');
    setForm({ name: '', email: '', company: '', service: '', budget: '', message: '' });
    setTouched({});
    setErrors({});
  };

  const Field = ({
    label,
    name,
    type = 'text',
    placeholder,
    required = false,
  }: {
    label: string;
    name: keyof FormData;
    type?: string;
    placeholder?: string;
    required?: boolean;
  }) => (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-white/70 mb-1.5">
        {label} {required && <span className="text-indigo-400">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={form[name]}
        onChange={handleChange}
        onBlur={handleBlur}
        placeholder={placeholder}
        aria-invalid={!!errors[name as keyof FormErrors]}
        aria-describedby={errors[name as keyof FormErrors] ? `${name}-error` : undefined}
        className={`input-field w-full px-4 py-3 rounded-xl text-sm text-white placeholder:text-white/30 transition-all duration-200 ${
          errors[name as keyof FormErrors] && touched[name]
            ? 'border-rose-500/60 bg-rose-500/5'
            : ''
        }`}
      />
      {errors[name as keyof FormErrors] && touched[name] && (
        <p id={`${name}-error`} role="alert" className="flex items-center gap-1.5 mt-1.5 text-xs text-rose-400">
          <AlertCircle size={12} />
          {errors[name as keyof FormErrors]}
        </p>
      )}
    </div>
  );

  return (
    <main className="overflow-x-hidden pt-24">
      {/* ── PAGE HERO ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] rounded-full bg-indigo-600/10 blur-3xl pointer-events-none" />
        <AnimatedSection className="relative z-10">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 mb-4 uppercase tracking-wider">
            Contact
          </span>
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-5">
            Let's start a <span className="gradient-text">conversation</span>
          </h1>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            Whether you have a fully-formed spec or just a rough idea — we'd love to hear from you.
            We respond to every inquiry within 24 hours.
          </p>
        </AnimatedSection>
      </section>

      {/* ── CONTACT INFO CARDS ── */}
      <section className="pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {contactInfo.map(({ icon: Icon, label, value, href, color, bg, border }, i) => (
            <AnimatedSection key={label} delay={i * 80} className="card-hover">
              <a
                href={href}
                className={`block p-5 rounded-2xl glass border ${border} group transition-all duration-300 hover:bg-white/[0.02]`}
              >
                <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${bg} border ${border} mb-3 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={18} className={color} />
                </div>
                <div className="text-xs text-white/40 mb-1">{label}</div>
                <div className="text-sm font-medium text-white leading-snug">{value}</div>
              </a>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ── MAIN CONTENT: FORM + SIDEBAR ── */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-5 gap-10">
          {/* ── FORM ── */}
          <AnimatedSection animation="fadeRight" className="lg:col-span-3">
            <div className="p-8 md:p-10 rounded-3xl glass border border-white/5 relative overflow-hidden">
              <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-indigo-600/5 blur-3xl pointer-events-none" />

              {status === 'success' ? (
                <div className="relative z-10 flex flex-col items-center justify-center text-center py-16">
                  <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-6" style={{ animation: 'glow 2s ease infinite alternate' }}>
                    <CheckCircle size={36} className="text-emerald-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">Message Sent!</h3>
                  <p className="text-white/50 text-sm max-w-sm mb-6">
                    Thanks for reaching out. One of our team members will be in touch within 24 hours.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                      <MessageSquare size={18} className="text-indigo-400" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-white">Send us a message</h2>
                      <p className="text-xs text-white/40">We reply within 24 hours, guaranteed</p>
                    </div>
                  </div>

                  <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <Field label="Full Name" name="name" placeholder="John Smith" required />
                      <Field label="Email Address" name="email" type="email" placeholder="john@company.com" required />
                    </div>

                    <Field label="Company (optional)" name="company" placeholder="Acme Corp" />

                    {/* Service select */}
                    <div>
                      <label htmlFor="service" className="block text-sm font-medium text-white/70 mb-1.5">
                        Service Needed <span className="text-indigo-400">*</span>
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={!!errors.service}
                        className={`input-field w-full px-4 py-3 rounded-xl text-sm text-white transition-all duration-200 bg-dark-800 ${
                          errors.service && touched.service ? 'border-rose-500/60 bg-rose-500/5' : ''
                        }`}
                      >
                        <option value="" className="bg-dark-800 text-white/40">Select a service…</option>
                        {services.map((s) => (
                          <option key={s} value={s} className="bg-dark-800 text-white">{s}</option>
                        ))}
                      </select>
                      {errors.service && touched.service && (
                        <p role="alert" className="flex items-center gap-1.5 mt-1.5 text-xs text-rose-400">
                          <AlertCircle size={12} /> {errors.service}
                        </p>
                      )}
                    </div>

                    {/* Budget select */}
                    <div>
                      <label htmlFor="budget" className="block text-sm font-medium text-white/70 mb-1.5">
                        Estimated Budget (optional)
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={form.budget}
                        onChange={handleChange}
                        className="input-field w-full px-4 py-3 rounded-xl text-sm text-white transition-all duration-200 bg-dark-800"
                      >
                        <option value="" className="bg-dark-800 text-white/40">Select a range…</option>
                        {budgets.map((b) => (
                          <option key={b} value={b} className="bg-dark-800 text-white">{b}</option>
                        ))}
                      </select>
                    </div>

                    {/* Message textarea */}
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-white/70 mb-1.5">
                        Project Details <span className="text-indigo-400">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        rows={5}
                        placeholder="Tell us about your project, goals, and any technical requirements you have in mind…"
                        aria-invalid={!!errors.message}
                        className={`input-field w-full px-4 py-3 rounded-xl text-sm text-white resize-none transition-all duration-200 ${
                          errors.message && touched.message ? 'border-rose-500/60 bg-rose-500/5' : ''
                        }`}
                      />
                      <div className="flex items-start justify-between mt-1.5">
                        {errors.message && touched.message ? (
                          <p role="alert" className="flex items-center gap-1.5 text-xs text-rose-400">
                            <AlertCircle size={12} /> {errors.message}
                          </p>
                        ) : <span />}
                        <span className={`text-xs ${form.message.length < 20 ? 'text-white/25' : 'text-emerald-400/60'}`}>
                          {form.message.length} chars
                        </span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="btn-primary w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-sm font-semibold text-white disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {status === 'submitting' ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending…
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send size={15} />
                        </>
                      )}
                    </button>

                    <p className="text-center text-xs text-white/30">
                      By submitting, you agree to our Privacy Policy. No spam, ever.
                    </p>
                  </form>
                </div>
              )}
            </div>
          </AnimatedSection>

          {/* ── SIDEBAR ── */}
          <AnimatedSection animation="fadeLeft" className="lg:col-span-2 space-y-6">
            {/* Response time badge */}
            <div className="p-5 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-sm font-semibold text-emerald-400">We're actively responding</span>
              </div>
              <p className="text-xs text-white/50">
                Our team is online and typically responds within 2–4 hours during business hours.
              </p>
            </div>

            {/* What happens next */}
            <div className="p-6 rounded-2xl glass border border-white/5">
              <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <Zap size={14} className="text-indigo-400" />
                What happens next
              </h3>
              <div className="space-y-4">
                {[
                  { step: '01', text: 'We review your message and identify the right team members.' },
                  { step: '02', text: 'You receive a personalized response within 24 hours.' },
                  { step: '03', text: 'We schedule a 30-min discovery call at your convenience.' },
                  { step: '04', text: 'You get a detailed proposal with timeline and pricing.' },
                ].map(({ step, text }) => (
                  <div key={step} className="flex gap-3 items-start">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-xs font-bold text-indigo-400">
                      {step}
                    </span>
                    <p className="text-xs text-white/55 leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Social links */}
            <div className="p-6 rounded-2xl glass border border-white/5">
              <h3 className="text-sm font-bold text-white mb-4">Connect with us</h3>
              <div className="space-y-3">
                {[
                  { icon: Globe, label: 'nexacode.dev', href: '#', color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
                  { icon: Globe, label: 'linkedin.com/in/nexacode', href: '#', color: 'text-sky-400', bg: 'bg-sky-500/10' },
                  { icon: Mail, label: 'hello@nexacode.dev', href: 'mailto:hello@nexacode.dev', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
                ].map(({ icon: Icon, label, href, color, bg }) => (
                  <a
                    key={label}
                    href={href}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/[0.02] transition-colors duration-200 group"
                  >
                    <div className={`w-8 h-8 rounded-lg ${bg} flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                      <Icon size={14} className={color} />
                    </div>
                    <span className="text-xs text-white/60 group-hover:text-white transition-colors duration-200">{label}</span>
                  </a>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <AnimatedSection className="text-center mb-12">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 mb-4 uppercase tracking-wider">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">Common questions</h2>
          <p className="text-white/50 text-sm">
            Still have questions? <a href="mailto:hello@nexacode.dev" className="text-indigo-400 hover:text-indigo-300 transition-colors duration-200">Email us directly</a>.
          </p>
        </AnimatedSection>

        <div className="space-y-3">
          {faqs.map(({ q, a }, i) => (
            <AnimatedSection key={q} delay={i * 80}>
              <div
                className={`rounded-2xl glass border transition-all duration-300 overflow-hidden ${
                  openFaq === i ? 'border-indigo-500/30' : 'border-white/5'
                }`}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                  aria-expanded={openFaq === i}
                >
                  <span className="text-sm font-semibold text-white pr-4">{q}</span>
                  <span
                    className={`flex-shrink-0 w-6 h-6 rounded-full border flex items-center justify-center text-indigo-400 transition-all duration-300 ${
                      openFaq === i ? 'border-indigo-500/50 bg-indigo-500/10 rotate-45' : 'border-white/20'
                    }`}
                  >
                    <span className="text-sm leading-none">+</span>
                  </span>
                </button>
                <div
                  className={`transition-all duration-400 ${openFaq === i ? 'max-h-48 pb-5' : 'max-h-0'} overflow-hidden`}
                >
                  <p className="px-5 text-sm text-white/55 leading-relaxed">{a}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>
    </main>
  );
}
