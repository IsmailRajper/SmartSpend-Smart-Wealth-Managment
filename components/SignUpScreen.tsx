import React, { useState } from 'react';
import { useGlobal } from '../context/GlobalContext';
import GlassCard from './GlassCard';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';

export default function SignUpScreen() {
  const { login } = useGlobal();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSignUp && getPasswordStrength(password) < 4) return;
    
    setLoading(true);
    // Simulate network delay
    setTimeout(async () => {
      await login(email, username);
      setLoading(false);
    }, 1000);
  };

  const getPasswordStrength = (pass: string) => {
    let score = 0;
    if (pass.length > 6) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[a-z]/.test(pass)) score++;
    if (/[0-9]/.test(pass) || /[^A-Za-z0-9]/.test(pass)) score++;
    return score;
  };

  const strength = getPasswordStrength(password);

  return (
    <div className="fixed inset-0 w-full h-full flex items-center justify-center p-4 bg-slate-950 overflow-hidden">
      {/* Background Blobs - Explicitly styled to ensure visibility */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-500/20 rounded-full blur-[100px] animate-float" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[100px] animate-float" style={{ animationDelay: '2s' }} />

      <GlassCard className="w-full max-w-md p-8 z-10 border border-slate-700/50 bg-slate-900/60 backdrop-blur-xl relative">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg shadow-emerald-500/30">
            <span className="text-3xl font-black text-white">S</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">SmartSpend</h1>
          <p className="text-slate-400">{isSignUp ? 'Create your account' : 'Welcome back'}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Username Field - Only visible during Sign Up */}
          {isSignUp && (
            <div className="space-y-2 animate-fadeInUp">
              <label className="text-sm font-medium text-slate-400">Username</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-lg py-3 pl-10 text-white focus:border-emerald-500 outline-none transition-colors placeholder:text-slate-600"
                  placeholder="John Doe"
                  required={isSignUp}
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-900/50 border border-slate-700 rounded-lg py-3 pl-10 text-white focus:border-emerald-500 outline-none transition-colors placeholder:text-slate-600"
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-900/50 border border-slate-700 rounded-lg py-3 pl-10 text-white focus:border-emerald-500 outline-none transition-colors placeholder:text-slate-600"
                placeholder="••••••••"
                required
              />
            </div>
            
            {isSignUp && (
              <div className="mt-2">
                <div className="flex gap-1 h-1 mb-2">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className={`flex-1 rounded-full transition-all duration-300 ${strength >= i ? 'bg-emerald-500' : 'bg-slate-800'}`} />
                  ))}
                </div>
                <p className="text-xs text-slate-500 text-right">
                  {strength < 2 ? 'Weak' : strength < 4 ? 'Medium' : 'Strong'}
                </p>
              </div>
            )}
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-lg transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 mt-6 active:scale-95"
          >
            {loading ? 'Processing...' : (isSignUp ? 'Sign Up' : 'Sign In')}
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button 
            type="button"
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-sm text-slate-400 hover:text-white transition-colors"
          >
            {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
          </button>
        </div>
      </GlassCard>
    </div>
  );
}