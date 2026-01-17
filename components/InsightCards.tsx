
import React, { useRef } from 'react';
import { useGlobal } from '../context/GlobalContext';
import GlassCard from './GlassCard';
import { Lock, TrendingUp, AlertTriangle, Zap, ChevronLeft, ChevronRight } from 'lucide-react';

export default function InsightCards({ onUnlock }: { onUnlock: () => void }) {
  const { isPremium } = useGlobal();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 340; // Card width + gap
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="space-y-6 pb-24 md:pb-0 animate-fadeInUp">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold dark:text-white">AI Insights</h2>
        
        {/* Desktop Arrows */}
        <div className="hidden md:flex gap-2">
          <button 
            onClick={() => scroll('left')}
            className="p-2 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-emerald-500 hover:text-white transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            onClick={() => scroll('right')}
            className="p-2 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-emerald-500 hover:text-white transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
      
      {/* Horizontal Scroll Container */}
      <div 
        ref={scrollContainerRef}
        className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-4 px-4 scrollbar-hide"
      >
        
        {/* Insight 1 */}
        <div className="snap-center shrink-0 w-80 md:w-96">
          <GlassCard className="h-96 p-6 flex flex-col justify-between bg-gradient-to-br from-emerald-500/20 to-transparent border-emerald-500/20">
            <div>
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center mb-4 text-emerald-500">
                <TrendingUp />
              </div>
              <h3 className="text-xl font-bold dark:text-white mb-2">Spending Trend</h3>
              <p className="text-slate-500 dark:text-slate-400">
                Your spending on <span className="text-emerald-500 font-bold">Food</span> has decreased by 12% compared to last week. Great job staying on budget!
              </p>
            </div>
            <div className="h-32 flex items-end justify-between gap-1 opacity-50">
              {[40, 60, 45, 70, 50, 30, 45].map((h, i) => (
                <div key={i} style={{ height: `${h}%` }} className="w-8 bg-emerald-500 rounded-t-sm" />
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Insight 2 */}
        <div className="snap-center shrink-0 w-80 md:w-96">
          <GlassCard className="h-96 p-6 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center mb-4 text-amber-500">
                <AlertTriangle />
              </div>
              <h3 className="text-xl font-bold dark:text-white mb-2">Unusual Activity</h3>
              <p className="text-slate-500 dark:text-slate-400">
                We noticed a spike in <span className="text-amber-500 font-bold">Entertainment</span> expenses this weekend.
              </p>
            </div>
            <div className="p-4 bg-amber-500/10 rounded-xl border border-amber-500/20">
              <p className="text-xs text-amber-500 font-mono">ALERT: +$80.00 above average</p>
            </div>
          </GlassCard>
        </div>

        {/* Pro Insight (Locked) */}
        <div className="snap-center shrink-0 w-80 md:w-96">
          <GlassCard 
            className="h-96 p-6 relative overflow-hidden group cursor-pointer"
            onClick={!isPremium ? onUnlock : undefined}
          >
            {/* Blurred Content */}
            <div className={`transition-all duration-300 ${!isPremium ? 'blur-md select-none' : ''} h-full flex flex-col justify-between`}>
               <div>
                  <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mb-4 text-purple-500">
                    <Zap />
                  </div>
                  <h3 className="text-xl font-bold dark:text-white mb-2">Investment Forecast</h3>
                  <p className="text-slate-500 dark:text-slate-400">
                    Based on your saving rate, you could reach $10k by investing in index funds by...
                  </p>
               </div>
               <div className="w-full h-32 bg-gradient-to-t from-purple-500/20 to-transparent rounded-xl" />
            </div>

            {/* Lock Overlay */}
            {!isPremium && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 z-20 backdrop-blur-[2px] p-6 text-center">
                <div className="p-4 bg-slate-900 rounded-full text-white mb-4 shadow-xl shadow-purple-500/20 group-hover:scale-110 transition-transform">
                  <Lock size={24} />
                </div>
                <h3 className="text-white font-bold text-lg">Pro Insight</h3>
                <p className="text-slate-300 text-sm mb-4">Unlock advanced investment forecasting and deep analytics.</p>
                <button className="px-4 py-2 bg-white text-black font-bold rounded-full text-sm hover:bg-slate-200">
                  Upgrade to View
                </button>
              </div>
            )}
          </GlassCard>
        </div>
        
        {/* Placeholder for scroll padding */}
        <div className="w-1" />

      </div>
    </div>
  );
}
