import { useState } from 'react';
import { Server, Eye, EyeOff, ArrowRight, Check } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

interface AuthPageProps {
  mode: 'login' | 'register';
  setCurrentPage: (p: string) => void;
}

export default function AuthPage({ mode, setCurrentPage }: AuthPageProps) {
  const [form, setForm] = useState({ name: '', email: '', password: '', company: '', confirm: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login, register } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (mode === 'register' && form.password !== form.confirm) {
      setError('Passwords do not match');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      let ok: boolean;
      if (mode === 'login') {
        ok = await login(form.email, form.password);
      } else {
        ok = await register(form.name, form.email, form.password, form.company);
      }
      if (ok) setCurrentPage('dashboard');
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-[#050505] border-r border-white/8 flex-col justify-between p-12">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-indigo-600/10 blur-[100px]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:48px_48px]" />
        </div>

        <div className="relative flex items-center gap-2.5">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <Server className="w-4 h-4 text-black" />
          </div>
          <span className="font-bold text-lg text-white">NexusHost</span>
        </div>

        <div className="relative">
          <h2 className="text-4xl font-bold gradient-text mb-6 leading-tight">
            {mode === 'login'
              ? 'Welcome back to enterprise infrastructure.'
              : 'Launch your first server in 60 seconds.'}
          </h2>
          <div className="space-y-4">
            {[
              '99.99% uptime SLA guaranteed',
              'Deploy servers across 180+ locations',
              'NVMe SSD performance on every plan',
              '24/7 expert support included',
            ].map((f, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center">
                  <Check className="w-3 h-3 text-indigo-400" />
                </div>
                <span className="text-sm text-white/50">{f}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <p className="text-xs text-white/20">Protected by NexusGuard™ Security</p>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-10">
            <div className="w-7 h-7 bg-white rounded-lg flex items-center justify-center">
              <Server className="w-3.5 h-3.5 text-black" />
            </div>
            <span className="font-bold text-white">NexusHost</span>
          </div>

          <h1 className="text-3xl font-bold text-white mb-2">
            {mode === 'login' ? 'Sign in' : 'Create account'}
          </h1>
          <p className="text-white/40 text-sm mb-8">
            {mode === 'login'
              ? "Don't have an account? "
              : 'Already have an account? '}
            <button
              onClick={() => setCurrentPage(mode === 'login' ? 'register' : 'login')}
              className="text-indigo-400 hover:text-indigo-300 transition-colors font-medium"
            >
              {mode === 'login' ? 'Sign up free' : 'Sign in'}
            </button>
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-medium text-white/50 mb-1.5 uppercase tracking-wide">Full name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="John Smith"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 text-white text-sm placeholder-white/20 focus:outline-none focus:border-indigo-500/60 focus:bg-indigo-500/5 transition-all"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5 uppercase tracking-wide">Email address</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                placeholder="john@company.com"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 text-white text-sm placeholder-white/20 focus:outline-none focus:border-indigo-500/60 focus:bg-indigo-500/5 transition-all"
              />
            </div>

            {mode === 'register' && (
              <div>
                <label className="block text-xs font-medium text-white/50 mb-1.5 uppercase tracking-wide">Company <span className="text-white/20">(optional)</span></label>
                <input
                  type="text"
                  value={form.company}
                  onChange={e => setForm(f => ({ ...f, company: e.target.value }))}
                  placeholder="Acme Corp"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 text-white text-sm placeholder-white/20 focus:outline-none focus:border-indigo-500/60 focus:bg-indigo-500/5 transition-all"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5 uppercase tracking-wide">Password</label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  required
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  placeholder="••••••••"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 text-white text-sm placeholder-white/20 focus:outline-none focus:border-indigo-500/60 focus:bg-indigo-500/5 transition-all pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                >
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {mode === 'register' && (
              <div>
                <label className="block text-xs font-medium text-white/50 mb-1.5 uppercase tracking-wide">Confirm password</label>
                <input
                  type={showPw ? 'text' : 'password'}
                  required
                  value={form.confirm}
                  onChange={e => setForm(f => ({ ...f, confirm: e.target.value }))}
                  placeholder="••••••••"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 text-white text-sm placeholder-white/20 focus:outline-none focus:border-indigo-500/60 focus:bg-indigo-500/5 transition-all"
                />
              </div>
            )}

            {error && (
              <div className="px-4 py-3 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                {error}
              </div>
            )}

            {mode === 'login' && (
              <div className="text-right">
                <button type="button" className="text-xs text-white/30 hover:text-white/60 transition-colors">Forgot password?</button>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-white text-black text-sm font-bold rounded-2xl hover:bg-white/90 transition-all duration-200 flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
              ) : (
                <>
                  {mode === 'login' ? 'Sign in' : 'Create account'}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {mode === 'register' && (
            <p className="text-xs text-white/25 mt-6 text-center leading-relaxed">
              By creating an account, you agree to our{' '}
              <button onClick={() => setCurrentPage('terms')} className="text-white/40 hover:text-white underline transition-colors">Terms of Service</button>
              {' '}and{' '}
              <button onClick={() => setCurrentPage('privacy')} className="text-white/40 hover:text-white underline transition-colors">Privacy Policy</button>.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
