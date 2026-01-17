import React, { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  hoverEffect?: boolean;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', onClick, hoverEffect = false }) => {
  return (
    <div 
      onClick={onClick}
      className={`
        relative overflow-hidden
        rounded-2xl border
        backdrop-blur-xl transition-all duration-300
        dark:bg-slate-900/60 dark:border-white/10 dark:text-white dark:shadow-black/20
        bg-white/80 border-slate-200/60 text-slate-900 shadow-sm
        ${hoverEffect ? 'hover:scale-[1.01] hover:shadow-xl dark:hover:bg-slate-900/70 hover:border-emerald-500/30 cursor-pointer' : ''}
        ${className}
      `}
    >
      {/* Glossy reflection effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none dark:from-white/5 opacity-50" />
      <div className="relative z-10 h-full">
        {children}
      </div>
    </div>
  );
};

export default GlassCard;