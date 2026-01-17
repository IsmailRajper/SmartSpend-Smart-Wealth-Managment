
import React, { useState } from 'react';
import { useGlobal } from '../context/GlobalContext';
import GlassCard from './GlassCard';
import { Check, Crown, Loader2, CreditCard, User } from 'lucide-react';

export default function ProScreen() {
  const { userProfile, isPremium, upgradeToPro, updateUserProfile, logout } = useGlobal();
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState(userProfile?.name || '');
  
  const handleUpgrade = async () => {
    setLoading(true);
    await upgradeToPro();
    setLoading(false);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (userProfile) {
      updateUserProfile(name, userProfile.avatar);
    }
  };

  const avatars = [
    `https://api.dicebear.com/7.x/avataaars/svg?seed=${userProfile?.uid}`,
    `https://api.dicebear.com/7.x/avataaars/svg?seed=Felix`,
    `https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka`,
    `https://api.dicebear.com/7.x/avataaars/svg?seed=Precious`
  ];

  return (
    <div className="space-y-6 pb-24 md:pb-0 animate-fadeInUp">
      <h2 className="text-2xl font-bold dark:text-white">Account & Plan</h2>

      {/* Profile Section */}
      <GlassCard className="p-6">
        <div className="flex flex-col md:flex-row gap-6 items-center">
          <div className="relative group">
             <img 
               src={userProfile?.avatar} 
               alt="Avatar" 
               className="w-24 h-24 rounded-full border-4 border-white/10 shadow-xl"
             />
             <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/50 rounded-full transition-all cursor-pointer">
               <span className="text-xs text-white font-bold">Edit</span>
             </div>
          </div>
          <form onSubmit={handleSaveProfile} className="flex-1 w-full space-y-4">
            <div>
              <label className="block text-sm text-slate-500 mb-1">Display Name</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="flex-1 bg-transparent border border-slate-200 dark:border-slate-700 rounded-lg p-2 dark:text-white focus:border-emerald-500 outline-none"
                />
                <button type="submit" className="px-4 py-2 bg-slate-200 dark:bg-slate-800 rounded-lg text-sm font-bold hover:bg-emerald-500 hover:text-white transition-colors">
                  Save
                </button>
              </div>
            </div>
            <div>
               <label className="block text-sm text-slate-500 mb-2">Choose Avatar</label>
               <div className="flex gap-2">
                 {avatars.map((av, i) => (
                   <img 
                    key={i} 
                    src={av} 
                    onClick={() => updateUserProfile(name, av)}
                    className={`w-10 h-10 rounded-full cursor-pointer hover:scale-110 transition-transform ${userProfile?.avatar === av ? 'ring-2 ring-emerald-500' : ''}`}
                   />
                 ))}
               </div>
            </div>
          </form>
        </div>
        <button 
          onClick={logout}
          className="mt-6 w-full py-2 border border-red-500/30 text-red-500 rounded-lg text-sm hover:bg-red-500 hover:text-white transition-colors"
        >
          Sign Out
        </button>
      </GlassCard>

      {/* Subscription Section */}
      {isPremium ? (
        <GlassCard className="p-8 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border-indigo-500/30 text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-purple-500/40">
            <Crown className="text-white" size={32} />
          </div>
          <h2 className="text-2xl font-bold dark:text-white mb-2">Pro Plan Active</h2>
          <p className="text-slate-500 dark:text-slate-300 mb-6">You have access to all premium features.</p>
          <div className="flex flex-wrap gap-2 justify-center">
             <span className="px-3 py-1 bg-white/10 rounded-full text-xs border border-white/10">AI Insights</span>
             <span className="px-3 py-1 bg-white/10 rounded-full text-xs border border-white/10">Unlimited Goals</span>
             <span className="px-3 py-1 bg-white/10 rounded-full text-xs border border-white/10">Export Data</span>
          </div>
        </GlassCard>
      ) : (
        <GlassCard className="p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
            <Crown size={120} />
          </div>
          <h3 className="text-xl font-bold dark:text-white mb-4">Upgrade to Pro</h3>
          <ul className="space-y-3 mb-6">
            {['Unlimited History', 'AI Powered Insights', 'Custom Categories', 'Priority Support'].map(feat => (
              <li key={feat} className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
                <div className="p-1 rounded-full bg-emerald-500/20 text-emerald-500"><Check size={12} /></div>
                {feat}
              </li>
            ))}
          </ul>
          
          <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-700 mb-4">
            <div className="flex items-center gap-3 mb-3 text-slate-400 text-sm">
              <CreditCard size={16} />
              <span>**** **** **** 4242</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-bold dark:text-white text-lg">$9.99<span className="text-sm font-normal text-slate-500">/mo</span></span>
            </div>
          </div>

          <button 
            onClick={handleUpgrade}
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/30 transition-all flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" /> : <><Crown size={18} /> Upgrade Now</>}
          </button>
        </GlassCard>
      )}
    </div>
  );
}
