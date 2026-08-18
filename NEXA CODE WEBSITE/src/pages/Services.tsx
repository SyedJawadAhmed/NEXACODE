import { NavLink } from 'react-router-dom';
import {
  Code2, Smartphone, Cloud, Brain, Palette, Shield,
  ArrowRight, CheckCircle, Zap, BarChart3, Database,
  Globe, Server, Layers, Lock, RefreshCw
} from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const services = [
  {
    icon: Code2,
    title: 'Web Development',
    shortDesc: 'High-performance web applications for modern businesses.',
    fullDesc:
      'We craft pixel-perfect, performant web applications using React, Next.js, Vue.js, and more. From SPAs to complex multi-tenant platforms — our engineers write clean, testable, maintainable code.',
    features: [
      'React / Next.js / Vue.js',
      'REST & GraphQL APIs',
      'Progressive Web Apps',
      'E2E Testing & CI/CD',
      'SEO Optimization',
      'Accessibility (WCAG AA)',
    ],
    gradient: 'from-indigo-500 to-violet-600',
    glow: 'rgba(99,102,241,0.25)',
    accent: 'indigo',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    shortDesc: 'Native & cross-platform apps that users love.',
    fullDesc:
      'We build iOS and Android apps using React Native and Flutter. Our mobile apps are smooth, offline-capable, and deeply integrated with device hardware — all backed by robust backend APIs.',
    features: [
      'React Native / Flutter',
      'iOS & Android native',
      'Offline-first architecture',
      'Push notifications',
      'App Store deployment',
      'Performance profiling',
    ],
    gradient: 'from-emerald-500 to-teal-600',
    glow: 'rgba(16,185,129,0.25)',
    accent: 'emerald',
  },
  {
    icon: Brain,
    title: 'AI & Machine Learning',
    shortDesc: 'Intelligent systems that learn, adapt, and automate.',
    fullDesc:
      'From NLP pipelines and recommendation engines to computer vision and LLM integrations — we make AI a practical business lever, not just a buzzword.',
    features: [
      'LLM Integration (GPT-4, Claude)',
      'Computer Vision',
      'NLP & Sentiment Analysis',
      'Recommendation Engines',
      'MLOps & Model Serving',
      'Data pipelines (Spark)',
    ],
    gradient: 'from-pink-500 to-rose-600',
    glow: 'rgba(236,72,153,0.25)',
    accent: 'pink',
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps',
    shortDesc: 'Infrastructure that scales, never sleeps, and costs less.',
    fullDesc:
      'We design cloud-native architectures on AWS, GCP, and Azure — with Infrastructure as Code, Kubernetes orchestration, and zero-downtime deployments built in from day one.',
    features: [
      'AWS / GCP / Azure',
      'Terraform & Pulumi (IaC)',
      'Kubernetes & Docker',
      'CI/CD Pipelines',
      '99.9% Uptime SLA',
      'Cost optimization',
    ],
    gradient: 'from-sky-500 to-blue-600',
    glow: 'rgba(14,165,233,0.25)',
    accent: 'sky',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    shortDesc: 'Beautiful, accessible, and conversion-driven design.',
    fullDesc:
      'Our designers create interfaces that feel intuitive and look stunning. We deliver full design systems, interactive Figma prototypes, and pixel-perfect handoffs every time.',
    features: [
      'User Research & Personas',
      'Wireframing & Prototyping',
      'Design Systems (Figma)',
      'Motion & Micro-interactions',
      'Usability Testing',
      'Brand Identity',
    ],
    gradient: 'from-orange-500 to-amber-600',
    glow: 'rgba(249,115,22,0.25)',
    accent: 'orange',
  },
  {
    icon: Shield,
    title: 'Security & Compliance',
    shortDesc: 'Protect your platform, data, and reputation.',
    fullDesc:
      'Our security engineers embed protection at every layer — from secure coding practices and penetration testing to SOC 2, GDPR, and HIPAA compliance frameworks.',
    features: [
      'Penetration Testing',
      'OWASP Top 10 Hardening',
      'SOC 2 & GDPR Compliance',
      'Security Audits',
      'Secrets Management',
      'Incident Response Plans',
    ],
    gradient: 'from-red-500 to-rose-700',
    glow: 'rgba(239,68,68,0.25)',
    accent: 'red',
  },
];

const process = [
  {
    step: '01',
    icon: BarChart3,
    title: 'Discovery & Strategy',
    desc: 'We deep-dive into your business goals, user needs, and technical constraints to craft a clear roadmap.',
  },
  {
    step: '02',
    icon: Palette,
    title: 'Design & Prototype',
    desc: 'Wireframes, interactive prototypes, and design systems built in Figma — reviewed with your team at every stage.',
  },
  {
    step: '03',
    icon: Code2,
    title: 'Build & Iterate',
    desc: 'Agile 2-week sprints with daily standups, weekly demos, and transparent progress tracking.',
  },
  {
    step: '04',
    icon: RefreshCw,
    title: 'Launch & Scale',
    desc: 'Zero-downtime deployments, monitoring, and continuous improvement post-launch.',
  },
];

const techCategories = [
  {
    icon: Globe,
    label: 'Frontend',
    items: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    icon: Server,
    label: 'Backend',
    items: ['Node.js', 'Python', 'Go', 'FastAPI', 'PostgreSQL', 'Redis'],
  },
  {
    icon: Database,
    label: 'Data & AI',
    items: ['TensorFlow', 'PyTorch', 'LangChain', 'Pinecone', 'Spark', 'dbt'],
  },
  {
    icon: Layers,
    label: 'Infrastructure',
    items: ['AWS', 'GCP', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions'],
  },
  {
    icon: Lock,
    label: 'Security',
    items: ['Vault', 'Snyk', 'OWASP ZAP', 'SonarQube', 'Auth0', 'Cloudflare'],
  },
];

export default function Services() {
  return (
    <main className="overflow-x-hidden pt-24">
      {/* ── PAGE HERO ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-indigo-600/10 blur-3xl pointer-events-none" />
        <AnimatedSection className="relative z-10">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 mb-4 uppercase tracking-wider">
            Services
          </span>
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-5 leading-tight">
            Everything you need to<br />
            <span className="gradient-text">ship great software</span>
          </h1>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            From early-stage product discovery to enterprise-grade scaling — we cover the full
            software development lifecycle with senior-level expertise at every layer.
          </p>
        </AnimatedSection>
      </section>

      {/* ── SERVICES GRID ── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="space-y-8">
          {services.map(({ icon: Icon, title, shortDesc, fullDesc, features, gradient, glow }, i) => (
            <AnimatedSection
              key={title}
              delay={i * 80}
              animation={i % 2 === 0 ? 'fadeRight' : 'fadeLeft'}
            >
              <div
                className="group relative p-8 md:p-10 rounded-3xl glass border border-white/5 overflow-hidden card-hover"
                style={{ '--glow': glow } as React.CSSProperties}
              >
                {/* Background glow on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  style={{ background: `radial-gradient(ellipse at 30% 50%, ${glow}, transparent 70%)` }}
                />
                <div className="relative z-10 grid md:grid-cols-2 gap-8 items-start">
                  {/* Left col */}
                  <div>
                    <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${gradient} mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon size={26} className="text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">{title}</h2>
                    <p className="text-sm text-indigo-400 font-medium mb-4">{shortDesc}</p>
                    <p className="text-white/55 text-sm leading-relaxed mb-6">{fullDesc}</p>
                    <NavLink
                      to="/contact"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-400 hover:text-white transition-colors duration-200"
                    >
                      Get a quote <ArrowRight size={14} />
                    </NavLink>
                  </div>
                  {/* Right col — features */}
                  <div className="grid grid-cols-2 gap-3">
                    {features.map((f) => (
                      <div key={f} className="flex items-center gap-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/5">
                        <CheckCircle size={14} className="text-indigo-400 shrink-0" />
                        <span className="text-xs text-white/70">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-dark-800/40" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-xl h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />
        <div className="max-w-7xl mx-auto relative z-10">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 mb-4 uppercase tracking-wider">
              Our Process
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">How we work</h2>
            <p className="text-white/50 max-w-xl mx-auto">
              A transparent, collaborative process designed to minimize risk and maximize speed-to-market.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Connector line */}
            <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-indigo-500/20 via-indigo-500/50 to-indigo-500/20" />
            {process.map(({ step, icon: Icon, title, desc }, i) => (
              <AnimatedSection key={step} delay={i * 120} className="relative">
                <div className="text-center p-6 rounded-2xl glass border border-white/5 card-hover group">
                  <div className="relative inline-flex items-center justify-center w-20 h-20 mb-4">
                    <div className="absolute inset-0 rounded-full bg-indigo-500/10 border border-indigo-500/20 group-hover:border-indigo-500/50 transition-colors duration-300" />
                    <div className="absolute inset-2 rounded-full bg-gradient-to-br from-indigo-600/20 to-violet-600/20" />
                    <Icon size={26} className="relative z-10 text-indigo-400 group-hover:text-white transition-colors duration-300" />
                    <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-indigo-500 flex items-center justify-center text-white text-xs font-bold">
                      {i + 1}
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── TECH STACK ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 mb-4 uppercase tracking-wider">
            Tech Stack
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">Technologies we master</h2>
          <p className="text-white/50 max-w-xl mx-auto">
            We stay current with the best tools and frameworks so your product is built on a future-proof foundation.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {techCategories.map(({ icon: Icon, label, items }, i) => (
            <AnimatedSection key={label} delay={i * 80} className="card-hover">
              <div className="h-full p-5 rounded-2xl glass border border-white/5 group">
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                    <Icon size={16} className="text-indigo-400" />
                  </div>
                  <span className="text-sm font-bold text-white">{label}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="inline-block px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/8 text-xs text-white/60"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center p-12 rounded-3xl gradient-border relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 via-violet-600/5 to-indigo-600/10" />
            <div className="relative z-10">
              <Zap size={32} className="text-indigo-400 mx-auto mb-4" />
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Not sure where to start?
              </h2>
              <p className="text-white/50 mb-8">
                Book a free 30-minute consultation. We'll listen, advise, and give you an honest assessment — no strings attached.
              </p>
              <NavLink
                to="/contact"
                className="btn-primary inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-base font-semibold text-white"
              >
                Book Free Consultation <ArrowRight size={16} />
              </NavLink>
            </div>
          </div>
        </AnimatedSection>
      </section>
    </main>
  );
}
