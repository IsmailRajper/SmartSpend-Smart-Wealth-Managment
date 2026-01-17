import React, { useState } from 'react';
import { useGlobal } from './context/GlobalContext';
import SignUpScreen from './components/SignUpScreen';
import Dashboard from './components/Dashboard';
import Transactions from './components/Transactions';
import InsightCards from './components/InsightCards';
import ProScreen from './components/ProScreen';
import { Home, List, PieChart, User, Moon, Sun } from 'lucide-react';

export default function App() {
  const { isAuthenticated, theme, toggleTheme } = useGlobal();
  const [activeTab, setActiveTab] = useState<'home' | 'activity' | 'insights' | 'account'>('home');

  if (!isAuthenticated) {
    return <SignUpScreen />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <Dashboard />;
      case 'activity': return <Transactions />;
      case 'insights': return <InsightCards onUnlock={() => setActiveTab('account')} />;
      case 'account': return <ProScreen />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className={`min-h-screen w-full transition-colors duration-500 flex relative font-sans ${theme === 'dark' ? 'dark bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'}`}>
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-emerald-500/20 rounded-full blur-[120px] animate-float opacity-60" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[100px] animate-float opacity-60" style={{ animationDelay: '3s' }} />
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 h-screen fixed left-0 top-0 border-r border-slate-200/60 dark:border-white/5 bg-white/50 dark:bg-slate-900/50 backdrop-blur-2xl z-50 shadow-xl shadow-slate-200/20 dark:shadow-none">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-10">
             <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
               <span className="text-xl font-bold text-white">S</span>
             </div>
             <h1 className="text-xl font-bold text-slate-800 dark:text-white tracking-tight">SmartSpend</h1>
          </div>
          
          <nav className="space-y-2">
            {[
              { id: 'home', icon: Home, label: 'Dashboard' },
              { id: 'activity', icon: List, label: 'Activity' },
              { id: 'insights', icon: PieChart, label: 'Insights' },
              { id: 'account', icon: User, label: 'Account' },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  activeTab === item.id 
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30' 
                  : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-8 border-t border-slate-200/60 dark:border-white/5">
           <button 
             onClick={toggleTheme}
             className="flex items-center gap-3 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
           >
             {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
             <span className="font-medium">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
           </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-64 relative z-10 min-h-screen">
        <div className="max-w-5xl mx-auto p-6 md:p-12 pb-32">
           {renderContent()}
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-4 left-4 right-4 h-16 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl z-50 flex items-center justify-around px-2">
         {[
            { id: 'home', icon: Home },
            { id: 'activity', icon: List },
            { id: 'insights', icon: PieChart },
            { id: 'account', icon: User },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`p-3 rounded-xl transition-all ${
                activeTab === item.id 
                ? 'bg-emerald-500 text-white translate-y-[-12px] shadow-lg shadow-emerald-500/40' 
                : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <item.icon size={24} />
            </button>
          ))}
      </div>
    </div>
  );
}