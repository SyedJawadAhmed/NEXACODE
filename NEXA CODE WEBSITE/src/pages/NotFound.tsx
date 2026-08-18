import { NavLink } from 'react-router-dom';
import { ArrowRight, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-indigo-600/15 blur-3xl" />
      <div className="relative z-10 text-center">
        <div className="text-9xl font-black gradient-text mb-4">404</div>
        <h1 className="text-3xl font-bold text-white mb-3">Page not found</h1>
        <p className="text-white/50 mb-8 max-w-sm mx-auto">
          Looks like this page took a coffee break. Let's get you back to somewhere useful.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <NavLink
            to="/"
            className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white"
          >
            <Home size={16} /> Back to Home
          </NavLink>
          <NavLink
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium text-white/70 hover:text-white glass border border-white/10 hover:border-indigo-500/30 transition-all duration-300"
          >
            Contact Support <ArrowRight size={14} />
          </NavLink>
        </div>
      </div>
    </main>
  );
}
