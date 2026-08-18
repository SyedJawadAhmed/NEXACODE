import { NavLink } from 'react-router-dom';
import {
  ArrowRight, Target, Heart, Zap, Users, Award,
  Globe, TrendingUp, CheckCircle, Star
} from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const team = [
  {
    name: 'Alex Rivera',
    role: 'CEO & Co-Founder',
    bio: 'Former Principal Engineer at Google. 15 years building products used by hundreds of millions.',
    initials: 'AR',
    gradient: 'from-indigo-500 to-violet-600',
    specialties: ['System Design', 'Product Strategy', 'Team Leadership'],
    stars: 5,
  },
  {
    name: 'Maya Chen',
    role: 'CTO & Co-Founder',
    bio: 'MIT PhD in CS. Led ML infrastructure at Stripe. Deep expertise in distributed systems and AI.',
    initials: 'MC',
    gradient: 'from-emerald-500 to-teal-600',
    specialties: ['Machine Learning', 'Distributed Systems', 'Cloud Architecture'],
    stars: 5,
  },
  {
    name: 'Daniel Park',
    role: 'Head of Design',
    bio: 'Previously Design Lead at Airbnb. Passionate about accessibility and design systems that scale.',
    initials: 'DP',
    gradient: 'from-pink-500 to-rose-600',
    specialties: ['UX Research', 'Design Systems', 'Accessibility'],
    stars: 5,
  },
  {
    name: 'Sophie Wright',
    role: 'Head of Engineering',
    bio: '12 years shipping production systems. Obsessed with clean code, testing, and developer experience.',
    initials: 'SW',
    gradient: 'from-sky-500 to-blue-600',
    specialties: ['Backend Engineering', 'DevOps', 'Code Quality'],
    stars: 5,
  },
  {
    name: 'Omar Hassan',
    role: 'Lead Mobile Engineer',
    bio: 'Published 30+ apps on the App Store & Play Store. Expert in React Native and Flutter performance.',
    initials: 'OH',
    gradient: 'from-orange-500 to-amber-600',
    specialties: ['React Native', 'Flutter', 'Mobile UX'],
    stars: 5,
  },
  {
    name: 'Lena Fischer',
    role: 'AI/ML Lead',
    bio: 'NeurIPS researcher turned industry engineer. Built LLM applications for Fortune 500 companies.',
    initials: 'LF',
    gradient: 'from-violet-500 to-purple-600',
    specialties: ['LLMs', 'MLOps', 'Computer Vision'],
    stars: 5,
  },
];

const values = [
  {
    icon: Target,
    title: 'Outcome-Driven',
    desc: 'We obsess over business outcomes, not activity metrics. Every line of code exists to create real value.',
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10',
    border: 'border-indigo-500/20',
  },
  {
    icon: Heart,
    title: 'Client Partnership',
    desc: 'We treat your business like our own. Honest communication, no surprises, and radical transparency.',
    color: 'text-rose-400',
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/20',
  },
  {
    icon: Zap,
    title: 'Speed with Quality',
    desc: 'Fast delivery without cutting corners. Automated testing, CI/CD, and peer review are non-negotiable.',
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/20',
  },
  {
    icon: Globe,
    title: 'Inclusive Engineering',
    desc: 'Accessibility, internationalization, and inclusive design are requirements, not afterthoughts.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
  },
];

const milestones = [
  { year: '2017', event: 'Founded in San Francisco with 3 engineers and a shared vision.' },
  { year: '2018', event: 'First enterprise client — $1M ARR milestone reached within 18 months.' },
  { year: '2020', event: 'Expanded to 25 engineers across 5 countries. Launched AI practice.' },
  { year: '2022', event: 'Recognized as Top 50 Fastest-Growing Tech Companies by TechCrunch.' },
  { year: '2023', event: 'Opened London office. Crossed 100 active enterprise clients globally.' },
  { year: '2024', event: '320+ projects shipped. $15M in client revenue generated through our software.' },
];

const awards = [
  { name: 'Clutch Top Dev Agency', year: '2023' },
  { name: 'G2 High Performer', year: '2023' },
  { name: 'GoodFirms Top 10', year: '2024' },
  { name: 'Webby Awards Honoree', year: '2024' },
];

export default function About() {
  return (
    <main className="overflow-x-hidden pt-24">
      {/* ── PAGE HERO ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
        <div className="absolute top-1/2 right-0 w-96 h-96 rounded-full bg-indigo-600/10 blur-3xl pointer-events-none" />
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection animation="fadeRight" className="relative z-10">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 mb-4 uppercase tracking-wider">
              About Us
            </span>
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6 leading-tight">
              We build software<br />
              <span className="gradient-text">that lasts</span>
            </h1>
            <p className="text-lg text-white/55 leading-relaxed mb-6">
              NexaCode was founded in 2017 by engineers who were tired of watching good ideas fail because of bad software. 
              We set out to build a different kind of agency — one where senior talent, honest communication, and shipping fast weren't trade-offs.
            </p>
            <p className="text-base text-white/45 leading-relaxed mb-8">
              Today we're a team of 60+ engineers, designers, and AI researchers working with startups, scale-ups, 
              and Fortune 500s across 15+ countries. We're remote-first, async-friendly, and ship-obsessed.
            </p>
            <div className="flex gap-4">
              <NavLink
                to="/contact"
                className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white"
              >
                Work with us <ArrowRight size={14} />
              </NavLink>
              <NavLink
                to="/portfolio"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium text-white/70 hover:text-white glass border border-white/10 hover:border-indigo-500/30 transition-all duration-300"
              >
                See Our Work
              </NavLink>
            </div>
          </AnimatedSection>

          {/* Stats card cluster */}
          <AnimatedSection animation="fadeLeft">
            <div className="relative">
              <img
                src="/images/about-team.jpg"
                alt="The NexaCode team"
                className="w-full rounded-2xl object-cover aspect-[4/3] border border-white/10"
                loading="lazy"
              />
              {/* Overlay stat cards */}
              <div className="absolute -bottom-6 -left-6 glass-dark rounded-2xl p-4 shadow-2xl border border-indigo-500/20">
                <div className="flex items-center gap-2 mb-1">
                  <Users size={16} className="text-indigo-400" />
                  <span className="text-xs text-white/50">Team Size</span>
                </div>
                <span className="text-2xl font-bold text-white">60+</span>
                <span className="text-xs text-white/40 block">engineers worldwide</span>
              </div>
              <div className="absolute -top-6 -right-6 glass-dark rounded-2xl p-4 shadow-2xl border border-emerald-500/20">
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp size={16} className="text-emerald-400" />
                  <span className="text-xs text-white/50">Founded</span>
                </div>
                <span className="text-2xl font-bold text-white">2017</span>
                <span className="text-xs text-white/40 block">San Francisco, CA</span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-dark-800/40" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-xl h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />
        <div className="max-w-7xl mx-auto relative z-10">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 mb-4 uppercase tracking-wider">
              Our Values
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">What we stand for</h2>
            <p className="text-white/50 max-w-xl mx-auto">
              Our values aren't slogans on a wall — they're the operating principles that guide every decision we make.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc, color, bg, border }, i) => (
              <AnimatedSection key={title} delay={i * 100} className="card-hover">
                <div className={`h-full p-6 rounded-2xl glass border ${border} group`}>
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${bg} border ${border} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={22} className={color} />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 mb-4 uppercase tracking-wider">
            The Team
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">Meet the builders</h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Senior engineers who've done it at the best companies — now applying that expertise to your business.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map(({ name, role, bio, initials, gradient, specialties, stars }, i) => (
            <AnimatedSection key={name} delay={i * 100} className="card-hover">
              <div className="h-full p-6 rounded-2xl glass border border-white/5 group relative overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                {/* Avatar */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white font-bold text-lg mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  {initials}
                </div>
                {/* Stars */}
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: stars }).map((_, j) => (
                    <Star key={j} size={11} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <h3 className="text-base font-bold text-white mb-0.5">{name}</h3>
                <p className="text-xs text-indigo-400 font-medium mb-3">{role}</p>
                <p className="text-sm text-white/50 leading-relaxed mb-4">{bio}</p>
                <div className="flex flex-wrap gap-1.5">
                  {specialties.map((s) => (
                    <span key={s} className="px-2 py-0.5 rounded text-xs text-white/40 bg-white/[0.04] border border-white/5">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-dark-800/40" />
        <div className="max-w-4xl mx-auto relative z-10">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 mb-4 uppercase tracking-wider">
              Our Journey
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">From startup to global agency</h2>
          </AnimatedSection>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/50 via-indigo-500/20 to-transparent" />

            <div className="space-y-8">
              {milestones.map(({ year, event }, i) => (
                <AnimatedSection key={year} delay={i * 80}>
                  <div className="flex gap-6 items-start pl-4 md:pl-0">
                    {/* Dot */}
                    <div className="relative z-10 flex-shrink-0 mt-1">
                      <div className="w-8 h-8 rounded-full bg-dark-800 border-2 border-indigo-500 flex items-center justify-center">
                        <CheckCircle size={13} className="text-indigo-400" />
                      </div>
                    </div>
                    {/* Content */}
                    <div className="flex-1 pb-2">
                      <span className="text-lg font-bold text-indigo-400 block mb-1">{year}</span>
                      <p className="text-sm text-white/60 leading-relaxed">{event}</p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── AWARDS ── */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <AnimatedSection className="text-center mb-10">
          <h2 className="text-2xl font-bold text-white">Recognition & Awards</h2>
        </AnimatedSection>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {awards.map(({ name, year }, i) => (
            <AnimatedSection key={name} delay={i * 80} className="card-hover">
              <div className="p-5 rounded-2xl glass border border-white/5 text-center group">
                <Award size={24} className="text-indigo-400 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                <div className="text-sm font-semibold text-white mb-1">{name}</div>
                <div className="text-xs text-white/40">{year}</div>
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
              <Users size={32} className="text-indigo-400 mx-auto mb-4" />
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Join our growing team</h2>
              <p className="text-white/50 mb-8 max-w-md mx-auto">
                We're always looking for exceptional engineers, designers, and strategists who love building great software.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <NavLink
                  to="/contact"
                  className="btn-primary inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-base font-semibold text-white"
                >
                  View Open Roles <ArrowRight size={16} />
                </NavLink>
                <NavLink
                  to="/services"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-base font-medium text-white/70 hover:text-white glass border border-white/10 hover:border-indigo-500/30 transition-all duration-300"
                >
                  Our Services
                </NavLink>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>
    </main>
  );
}
