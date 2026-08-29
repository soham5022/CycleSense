import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCycle } from '../context/CycleContext';
import { Sparkles, ArrowRight, ShieldCheck, Lock, Mail, User, Layers } from 'lucide-react';

export const AuthPage: React.FC = () => {
  const navigate = useNavigate();
  const { presets, loadPreset, updateUserProfile } = useCycle();

  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name) {
      updateUserProfile({ name });
    }
    navigate('/dashboard');
  };

  const handleQuickDemo = (presetId: string) => {
    loadPreset(presetId);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md glass-card rounded-3xl p-6 sm:p-8 shadow-soft-xl border border-purple-100/90">
        {/* Brand Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-600 via-brand-500 to-rose-400 flex items-center justify-center text-white mx-auto shadow-soft mb-3">
            <Sparkles className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold font-display text-slate-900">
            {isSignUp ? 'Create your profile' : 'Welcome to CycleSense'}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Empathetic, uncertainty-aware menstrual tracking
          </p>
        </div>

        {/* Quick Demo Selector */}
        <div className="mb-6 p-3.5 rounded-2xl bg-gradient-to-r from-brand-50/80 to-purple-50/60 border border-purple-100/80">
          <div className="flex items-center gap-1.5 text-xs font-bold text-brand-900 mb-2">
            <Layers className="w-4 h-4 text-brand-600" />
            <span>Instant Demo Access (Recommended)</span>
          </div>
          <div className="space-y-1.5">
            {presets.slice(0, 3).map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleQuickDemo(preset.id)}
                className="w-full text-left p-2 rounded-xl bg-white hover:bg-brand-50/50 border border-purple-100 hover:border-brand-300 transition-all flex items-center justify-between text-xs group"
              >
                <div>
                  <span className="font-semibold text-slate-800 block group-hover:text-brand-700">
                    {preset.name}
                  </span>
                  <span className="text-[10px] text-slate-500">{preset.tagline}</span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-brand-600 group-hover:translate-x-0.5 transition-all" />
              </button>
            ))}
          </div>
        </div>

        <div className="relative flex py-2 items-center mb-4">
          <div className="flex-grow border-t border-slate-200"></div>
          <span className="flex-shrink mx-3 text-[11px] uppercase font-bold text-slate-400">
            Or continue with email
          </span>
          <div className="flex-grow border-t border-slate-200"></div>
        </div>

        {/* Form */}
        <form onSubmit={handleAuthSubmit} className="space-y-4">
          {isSignUp && (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Your Preferred Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  required={isSignUp}
                  placeholder="e.g. Maya"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 text-xs font-medium text-slate-800"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 text-xs font-medium text-slate-800"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 text-xs font-medium text-slate-800"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-soft hover:shadow-soft-lg transition-all flex items-center justify-center gap-2"
          >
            <span>{isSignUp ? 'Create CycleSense Profile' : 'Sign In'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Toggle sign in / sign up */}
        <div className="mt-5 text-center text-xs text-slate-600">
          {isSignUp ? (
            <p>
              Already have a profile?{' '}
              <button
                type="button"
                onClick={() => setIsSignUp(false)}
                className="font-bold text-brand-600 hover:underline"
              >
                Sign in here
              </button>
            </p>
          ) : (
            <p>
              New to CycleSense?{' '}
              <button
                type="button"
                onClick={() => setIsSignUp(true)}
                className="font-bold text-brand-600 hover:underline"
              >
                Create an account
              </button>{' '}
              or{' '}
              <Link to="/onboarding" className="font-bold text-brand-600 hover:underline">
                take guided onboarding
              </Link>
            </p>
          )}
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Local storage persistence • No data sold</span>
        </div>
      </div>
    </div>
  );
};
