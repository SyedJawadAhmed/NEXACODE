import { useState, useRef, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import {
  ArrowRight, ArrowLeft, ExternalLink, Code2,
  Smartphone, Brain, Cloud, Filter, ChevronRight
} from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const categories = ['All', 'Web App', 'Mobile', 'AI/ML', 'Cloud', 'SaaS'];

const projects = [
  {
    id: 1,
    title: 'FinanceFlow Platform',
    category: 'SaaS',
    tags: ['Web App', 'SaaS'],
    tech: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    image: '/images/portfolio-1.jpg',
    description:
      'A comprehensive fintech platform serving 50,000+ daily active users with real-time portfolio tracking, automated trading signals, and regulatory reporting.',
    highlights: ['50K+ DAU', '99.99% uptime', '2× revenue growth'],
    icon: Code2,
    gradient: 'from-indigo-500 to-violet-600',
    featured: true,
  },
  {
    id: 2,
    title: 'MedTech Mobile Suite',
    category: 'Mobile',
    tags: ['Mobile', 'AI/ML'],
    tech: ['React Native', 'Python', 'TensorFlow', 'Firebase'],
    image: '/images/portfolio-2.jpg',
    description:
      'AI-powered diagnostic companion app used by 3,000+ clinicians in 12 countries — integrates with hospital EHR systems and real-time imaging analysis.',
    highlights: ['3K+ clinicians', '70% faster triage', 'FDA-cleared'],
    icon: Smartphone,
    gradient: 'from-emerald-500 to-teal-600',
    featured: true,
  },
  {
    id: 3,
    title: 'Synthia AI Platform',
    category: 'AI/ML',
    tags: ['AI/ML', 'SaaS'],
    tech: ['Next.js', 'FastAPI', 'LangChain', 'Pinecone'],
    image: '/images/portfolio-3.jpg',
    description:
      'Enterprise LLM orchestration platform enabling Fortune 500 companies to deploy private AI assistants with full data governance and audit trails.',
    highlights: ['25+ enterprise clients', '$2M ARR', 'SOC 2 Type II'],
    icon: Brain,
    gradient: 'from-pink-500 to-rose-600',
    featured: true,
  },
  {
    id: 4,
    title: 'CloudShift DevOps Suite',
    category: 'Cloud',
    tags: ['Cloud', 'SaaS'],
    tech: ['Terraform', 'Kubernetes', 'Go', 'AWS'],
    image: '/images/portfolio-1.jpg',
    description:
      'Infrastructure automation platform that reduced cloud costs by 40% for a 200-engineer engineering org — includes drift detection and auto-remediation.',
    highlights: ['40% cost reduction', '200 engineers', '6 cloud providers'],
    icon: Cloud,
    gradient: 'from-sky-500 to-blue-600',
    featured: false,
  },
  {
    id: 5,
    title: 'RetailIQ E-commerce Engine',
    category: 'Web App',
    tags: ['Web App'],
    tech: ['Vue.js', 'Python', 'MongoDB', 'Elasticsearch'],
    image: '/images/portfolio-2.jpg',
    description:
      'Headless commerce platform with AI-driven personalization — delivered a 35% uplift in conversion rate and handles 10M+ product SKUs in real time.',
    highlights: ['35% conversion lift', '10M+ SKUs', '99.95% availability'],
    icon: Code2,
    gradient: 'from-orange-500 to-amber-600',
    featured: false,
  },
  {
    id: 6,
    title: 'EduLeap LMS',
    category: 'Web App',
    tags: ['Web App', 'Mobile'],
    tech: ['React', 'GraphQL', 'Flutter', 'GCP'],
    image: '/images/portfolio-3.jpg',
    description:
      'Modern learning management system for 500K+ students — live video lessons, AI-generated quizzes, progress analytics, and a mobile-first learner experience.',
    highlights: ['500K+ students', '4.9★ app rating', 'WCAG AA compliant'],
    icon: Code2,
    gradient: 'from-violet-500 to-purple-600',
    featured: false,
  },
];

// ── Featured Carousel ─────────────────────────────────────────────────────────
function FeaturedCarousel() {
  const featured = projects.filter((p) => p.featured);
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startAuto = () => {
    intervalRef.current = setInterval(() => {
      go(1);
    }, 5000);
  };

  const stopAuto = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  useEffect(() => {
    startAuto();
    return () => stopAuto();
  }, [current]);

  const go = (dir: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent((c) => (c + dir + featured.length) % featured.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const proj = featured[current];

  return (
    <div
      className="relative overflow-hidden rounded-3xl glass border border-white/5"
      onMouseEnter={stopAuto}
      onMouseLeave={startAuto}
    >
      {/* Image */}
      <div className="relative h-64 sm:h-80 md:h-96 overflow-hidden">
        <img
          key={proj.id}
          src={proj.image}
          alt={proj.title}
          className="w-full h-full object-cover transition-all duration-700"
          style={{ opacity: isAnimating ? 0 : 1, transform: isAnimating ? 'scale(1.05)' : 'scale(1)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/60 to-transparent" />

        {/* Nav arrows */}
        <button
          onClick={() => go(-1)}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white/10 transition-all duration-200 group"
          aria-label="Previous project"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-0.5 transition-transform" />
        </button>
        <button
          onClick={() => go(1)}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white/10 transition-all duration-200 group"
          aria-label="Next project"
        >
          <ArrowRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
        </button>

        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${proj.gradient}`}>
            <proj.icon size={12} />
            {proj.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 md:p-8">
        <div
          className="transition-all duration-500"
          style={{ opacity: isAnimating ? 0 : 1, transform: isAnimating ? 'translateY(10px)' : 'translateY(0)' }}
        >
          <h3 className="text-2xl font-bold text-white mb-2">{proj.title}</h3>
          <p className="text-white/55 text-sm leading-relaxed mb-5">{proj.description}</p>

          <div className="flex flex-wrap gap-3 mb-5">
            {proj.highlights.map((h) => (
              <span key={h} className="px-3 py-1 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-300 font-medium">
                ✓ {h}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 mb-5">
            {proj.tech.map((t) => (
              <span key={t} className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/8 text-xs text-white/50">
                {t}
              </span>
            ))}
          </div>

          <NavLink
            to="/contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors duration-200"
          >
            Start a similar project <ArrowRight size={14} />
          </NavLink>
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-4 right-6 flex gap-1.5">
        {featured.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`transition-all duration-300 rounded-full ${
              i === current ? 'w-6 h-1.5 bg-indigo-400' : 'w-1.5 h-1.5 bg-white/30'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.tags.includes(activeCategory));

  return (
    <main className="overflow-x-hidden pt-24">
      {/* ── PAGE HERO ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] rounded-full bg-violet-600/10 blur-3xl pointer-events-none" />
        <AnimatedSection className="relative z-10">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 mb-4 uppercase tracking-wider">
            Portfolio
          </span>
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-5">
            Projects that <span className="gradient-text">make an impact</span>
          </h1>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            Over 320 projects shipped across every industry. Here's a selection of the work we're most proud of.
          </p>
        </AnimatedSection>
      </section>

      {/* ── FEATURED CAROUSEL ── */}
      <section className="pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <AnimatedSection>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
              Featured Projects
            </h2>
            <span className="text-xs text-white/30">Auto-advances every 5s</span>
          </div>
          <FeaturedCarousel />
        </AnimatedSection>
      </section>

      {/* ── FILTER + ALL PROJECTS ── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Filter pills */}
        <AnimatedSection className="mb-10">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-white/40 text-sm mr-2">
              <Filter size={14} />
              Filter:
            </div>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30'
                    : 'glass border border-white/10 text-white/60 hover:text-white hover:border-indigo-500/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((proj, i) => (
            <AnimatedSection key={proj.id} delay={i * 80} className="card-hover group">
              <div
                className="h-full rounded-2xl overflow-hidden glass border border-white/5 relative"
                onMouseEnter={() => setHoveredId(proj.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Thumbnail */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className={`w-full h-full object-cover transition-transform duration-700 ${hoveredId === proj.id ? 'scale-110' : 'scale-100'}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/30 to-transparent" />
                  <div className={`absolute inset-0 bg-gradient-to-br ${proj.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />

                  {/* Category badge */}
                  <span className={`absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${proj.gradient}`}>
                    {proj.category}
                  </span>

                  {/* External link icon */}
                  <div className={`absolute top-3 right-3 w-8 h-8 rounded-full glass flex items-center justify-center text-white transition-all duration-300 ${hoveredId === proj.id ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}>
                    <ExternalLink size={14} />
                  </div>
                </div>

                {/* Card content */}
                <div className="p-5">
                  <h3 className="text-base font-bold text-white mb-2">{proj.title}</h3>
                  <p className="text-xs text-white/50 leading-relaxed mb-4 line-clamp-2">{proj.description}</p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {proj.tech.slice(0, 3).map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded text-xs text-white/40 bg-white/[0.04] border border-white/5">
                        {t}
                      </span>
                    ))}
                    {proj.tech.length > 3 && (
                      <span className="px-2 py-0.5 rounded text-xs text-white/30">+{proj.tech.length - 3}</span>
                    )}
                  </div>

                  {/* Highlights */}
                  <div className="space-y-1">
                    {proj.highlights.slice(0, 2).map((h) => (
                      <div key={h} className="flex items-center gap-1.5 text-xs text-emerald-400/80">
                        <ChevronRight size={10} />
                        {h}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center p-10 rounded-3xl gradient-border relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 via-violet-600/5 to-indigo-600/10" />
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Your project could be next
              </h2>
              <p className="text-white/50 mb-8 max-w-md mx-auto">
                Let's discuss how we can solve your business challenge with clean, scalable software.
              </p>
              <NavLink
                to="/contact"
                className="btn-primary inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-base font-semibold text-white"
              >
                Let's Build Together <ArrowRight size={16} />
              </NavLink>
            </div>
          </div>
        </AnimatedSection>
      </section>
    </main>
  );
}
