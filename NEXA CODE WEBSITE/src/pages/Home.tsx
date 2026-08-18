import { useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  ArrowRight, ChevronRight, Code2, Smartphone, Cloud,
  Brain, Shield, Zap, Star, Users, Award, Globe,
  CheckCircle, Play, TrendingUp, Layers, Cpu
} from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

// ── Particles background ──────────────────────────────────────────────────────
function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    let animId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles: { x: number; y: number; vx: number; vy: number; r: number; alpha: number }[] = [];
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(99,102,241,${p.alpha})`;
        ctx.fill();
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(99,102,241,${0.15 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ opacity: 0.6 }}
    />
  );
}

// ── Counter component ──────────────────────────────────────────────────────────
function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const step = target / (duration / 16);
          let current = 0;
          const timer = setInterval(() => {
            current = Math.min(current + step, target);
            setCount(Math.floor(current));
            if (current >= target) clearInterval(timer);
          }, 16);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

// ── Tech stack marquee ────────────────────────────────────────────────────────
const techStack = [
  'React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'Docker',
  'Kubernetes', 'PostgreSQL', 'MongoDB', 'GraphQL', 'Next.js',
  'TensorFlow', 'Flutter', 'Vue.js', 'Redis', 'Terraform',
];

// ── Services data ─────────────────────────────────────────────────────────────
const services = [
  {
    icon: Code2,
    title: 'Web Development',
    desc: 'Full-stack web applications built with modern frameworks and best practices.',
    color: 'from-indigo-500 to-violet-600',
    glow: 'rgba(99,102,241,0.3)',
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    desc: 'Native and cross-platform mobile experiences for iOS and Android.',
    color: 'from-emerald-500 to-teal-600',
    glow: 'rgba(16,185,129,0.3)',
  },
  {
    icon: Brain,
    title: 'AI & ML Solutions',
    desc: 'Intelligent systems powered by machine learning and deep neural networks.',
    color: 'from-pink-500 to-rose-600',
    glow: 'rgba(236,72,153,0.3)',
  },
  {
    icon: Cloud,
    title: 'Cloud Infrastructure',
    desc: 'Scalable, resilient cloud architectures on AWS, GCP, and Azure.',
    color: 'from-sky-500 to-blue-600',
    glow: 'rgba(14,165,233,0.3)',
  },
];

// ── Stats data ─────────────────────────────────────────────────────────────────
const stats = [
  { icon: Users, value: 150, suffix: '+', label: 'Clients Served' },
  { icon: Award, value: 320, suffix: '+', label: 'Projects Delivered' },
  { icon: Globe, value: 15, suffix: '+', label: 'Countries Reached' },
  { icon: TrendingUp, value: 98, suffix: '%', label: 'Client Satisfaction' },
];

// ── Testimonials ──────────────────────────────────────────────────────────────
const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'CTO, FinanceFlow',
    text: 'NexaCode transformed our legacy system into a blazing-fast modern platform. The team\'s technical depth and professionalism exceeded every expectation.',
    stars: 5,
    avatar: 'SM',
  },
  {
    name: 'James Rodriguez',
    role: 'Founder, LaunchPad',
    text: 'From MVP to scaling to 100K users — NexaCode was with us every step. Unmatched engineering quality and a team that truly understands product.',
    stars: 5,
    avatar: 'JR',
  },
  {
    name: 'Priya Sharma',
    role: 'Product Director, MedTech AI',
    text: 'The AI solution they built reduced our diagnostic processing time by 70%. Genuinely world-class machine learning expertise.',
    stars: 5,
    avatar: 'PS',
  },
];

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-dark-900 grid-bg" />
        <ParticleField />

        {/* Glow orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-indigo-600/20 blur-3xl" style={{ animation: 'pulseSlow 5s ease-in-out infinite' }} />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-violet-600/15 blur-3xl" style={{ animation: 'pulseSlow 7s ease-in-out infinite 2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-indigo-500/5 blur-3xl" />

        {/* Hero image overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(/images/hero-bg.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900/60 via-transparent to-dark-900" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-32 pb-24">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-indigo-500/30 text-sm text-indigo-300 mb-8"
            style={{ animation: 'fadeIn 1s ease 0.2s both' }}
          >
            <Zap size={12} className="text-indigo-400" />
            <span>Trusted by 150+ companies worldwide</span>
            <ChevronRight size={12} />
          </div>

          {/* Headline */}
          <h1
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
            style={{ animation: 'slideUp 0.9s ease 0.4s both' }}
          >
            <span className="block text-white mb-2">We Build</span>
            <span className="block gradient-text-hero">Digital Excellence</span>
          </h1>

          <p
            className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ animation: 'slideUp 0.9s ease 0.6s both' }}
          >
            End-to-end software development — from elegant web apps and AI models
            to cloud-native infrastructure. We turn your vision into reality, fast.
          </p>

          {/* CTA buttons */}
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            style={{ animation: 'slideUp 0.9s ease 0.8s both' }}
          >
            <NavLink
              to="/contact"
              className="btn-primary inline-flex items-center gap-3 px-8 py-4 rounded-2xl text-base font-semibold text-white shadow-xl"
            >
              Start Your Project
              <ArrowRight size={18} />
            </NavLink>
            <NavLink
              to="/portfolio"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl text-base font-semibold text-white/80 hover:text-white glass border border-white/10 hover:border-indigo-500/40 transition-all duration-300 hover:bg-white/5"
            >
              <Play size={16} className="text-indigo-400" />
              View Our Work
            </NavLink>
          </div>

          {/* Scroll indicator */}
          <div
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            style={{ animation: 'fadeIn 1s ease 1.5s both' }}
          >
            <span className="text-xs text-white/30 tracking-widest uppercase">Scroll</span>
            <div className="w-px h-10 bg-gradient-to-b from-indigo-500 to-transparent" style={{ animation: 'pulseSlow 2s ease infinite' }} />
          </div>
        </div>
      </section>

      {/* ── TECH MARQUEE ── */}
      <section className="py-8 bg-dark-800/50 border-y border-white/5 overflow-hidden">
        <div className="marquee-container">
          <div className="marquee-track">
            {[...techStack, ...techStack].map((tech, i) => (
              <div
                key={i}
                className="inline-flex items-center gap-2 px-6 py-2 mx-3 rounded-full glass text-sm text-white/50 border border-white/5 whitespace-nowrap"
              >
                <Cpu size={12} className="text-indigo-400" />
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES OVERVIEW ── */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 mb-4 uppercase tracking-wider">
            What We Do
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Our Core Services
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Comprehensive software solutions tailored to your business goals, powered by cutting-edge technology.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map(({ icon: Icon, title, desc, color, glow }, i) => (
            <AnimatedSection key={title} delay={i * 100} className="card-hover">
              <div
                className="h-full p-6 rounded-2xl glass border border-white/5 group cursor-pointer relative overflow-hidden"
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `radial-gradient(circle at 50% 0%, ${glow}, transparent 70%)` }}
                />
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <Icon size={22} className="text-white" />
                </div>
                <h3 className="text-base font-bold text-white mb-2">{title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{desc}</p>
                <div className="mt-4 flex items-center gap-1 text-xs text-indigo-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Learn more <ArrowRight size={12} />
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="text-center mt-10" delay={400}>
          <NavLink
            to="/services"
            className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-medium text-sm transition-colors duration-200"
          >
            Explore all services
            <ArrowRight size={14} />
          </NavLink>
        </AnimatedSection>
      </section>

      {/* ── STATS ── */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/10 via-violet-600/10 to-indigo-600/10" />
        <div className="absolute inset-0 grid-bg opacity-30" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map(({ icon: Icon, value, suffix, label }, i) => (
              <AnimatedSection key={label} delay={i * 100} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 mb-4">
                  <Icon size={24} className="text-indigo-400" />
                </div>
                <div className="text-4xl sm:text-5xl font-bold text-white mb-1">
                  <Counter target={value} suffix={suffix} />
                </div>
                <div className="text-sm text-white/50">{label}</div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection animation="fadeRight">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 mb-4 uppercase tracking-wider">
              Why NexaCode
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
              Engineering-first approach to every project
            </h2>
            <p className="text-white/50 mb-8 leading-relaxed">
              We combine deep technical expertise with product thinking to deliver software that 
              solves real problems. No fluff — just clean code, clear communication, and results.
            </p>
            <div className="space-y-4">
              {[
                { icon: Shield, text: 'Security-first development practices', color: 'text-indigo-400' },
                { icon: Zap, text: 'Agile delivery with 2-week sprints', color: 'text-yellow-400' },
                { icon: Layers, text: 'Scalable architecture from day one', color: 'text-emerald-400' },
                { icon: CheckCircle, text: '99.9% uptime SLA across all platforms', color: 'text-blue-400' },
              ].map(({ icon: Icon, text, color }) => (
                <div key={text} className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 ${color}`}>
                    <Icon size={16} />
                  </div>
                  <span className="text-white/70 text-sm">{text}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 flex gap-4">
              <NavLink
                to="/about"
                className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white"
              >
                Our Story <ArrowRight size={14} />
              </NavLink>
              <NavLink
                to="/portfolio"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium text-white/70 hover:text-white glass border border-white/10 hover:border-indigo-500/30 transition-all duration-300"
              >
                View Work
              </NavLink>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="fadeLeft">
            <div className="relative">
              <img
                src="/images/about-team.jpg"
                alt="NexaCode development team"
                className="w-full rounded-2xl object-cover aspect-[4/3] border border-white/10"
                loading="lazy"
              />
              {/* Floating badge */}
              <div className="absolute -bottom-5 -left-5 glass-dark rounded-2xl px-5 py-4 shadow-2xl border border-indigo-500/20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
                    <Award size={18} className="text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Top-rated Agency</div>
                    <div className="text-xs text-white/50">Clutch · GoodFirms · G2</div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-5 -right-5 glass-dark rounded-2xl px-4 py-3 shadow-2xl border border-emerald-500/20">
                <div className="text-xs text-white/50 mb-1">Avg. Delivery Time</div>
                <div className="text-lg font-bold text-emerald-400">6 Weeks</div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-dark-800/40" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

        <div className="max-w-7xl mx-auto relative z-10">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 mb-4 uppercase tracking-wider">
              Testimonials
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Loved by our clients
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">
              Don't take our word for it — here's what the people we've worked with have to say.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(({ name, role, text, stars, avatar }, i) => (
              <AnimatedSection key={name} delay={i * 120} className="card-hover">
                <div className="h-full p-6 rounded-2xl glass border border-white/5 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  {/* Stars */}
                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: stars }).map((_, j) => (
                      <Star key={j} size={14} className="text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-white/70 leading-relaxed mb-5 italic">"{text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-xs font-bold text-white shrink-0">
                      {avatar}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">{name}</div>
                      <div className="text-xs text-white/40">{role}</div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="max-w-4xl mx-auto text-center p-12 rounded-3xl relative overflow-hidden gradient-border">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 via-violet-600/5 to-indigo-600/10" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent" />
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 mb-6">
                <Zap size={28} className="text-indigo-400" />
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                Ready to build something great?
              </h2>
              <p className="text-white/50 mb-8 max-w-lg mx-auto">
                Tell us about your project. We'll get back to you within 24 hours with a free consultation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <NavLink
                  to="/contact"
                  className="btn-primary inline-flex items-center gap-3 px-8 py-4 rounded-2xl text-base font-semibold text-white"
                >
                  Start a Conversation
                  <ArrowRight size={18} />
                </NavLink>
                <NavLink
                  to="/services"
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl text-base font-medium text-white/70 hover:text-white glass border border-white/10 hover:border-indigo-500/30 transition-all duration-300"
                >
                  Explore Services
                </NavLink>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>
    </main>
  );
}
