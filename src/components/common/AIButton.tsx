import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

interface AIButtonProps {
  onClick?: () => void;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const AIButton: React.FC<AIButtonProps> = ({
  onClick,
  label = 'Ask AI Assistant',
  size = 'md',
  className = ''
}) => {
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    md: 'px-4.5 py-2.5 text-xs sm:text-sm gap-2',
    lg: 'px-6 py-3.5 text-sm sm:text-base gap-2.5'
  }[size];

  const iconSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  }[size];

  return (
    <motion.button
      whileHover={{ scale: 1.04, y: -1 }}
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className={`relative inline-flex items-center justify-center font-bold tracking-wide rounded-full text-[#E8EDE4] bg-gradient-to-r from-[#263129] via-[#1A231C] to-[#0F1511] border border-[#C6A15B]/50 shadow-[0_4px_20px_rgba(198,161,91,0.25)] hover:shadow-[0_8px_30px_rgba(198,161,91,0.45)] hover:border-[#C6A15B] transition-all duration-300 overflow-hidden group cursor-pointer ${sizeClasses} ${className}`}
    >
      {/* Ambient Pulsing Glow Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#C6A15B]/20 via-[#879A77]/10 to-[#D4A373]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse" />

      {/* Rotating Shimmer Border Ring */}
      <div className="absolute -inset-0.5 rounded-full border border-dashed border-[#C6A15B]/30 animate-[spin_8s_linear_infinite] opacity-60 group-hover:opacity-100" />

      {/* Light Sweep Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />

      {/* Sparkles Icon with Pulse */}
      <div className="relative z-10 flex items-center justify-center text-[#D4A373] group-hover:rotate-12 transition-transform duration-300">
        <Sparkles className={`${iconSizes} animate-pulse drop-shadow-[0_0_8px_rgba(212,163,115,0.8)]`} />
      </div>

      {/* Button Text */}
      <span className="relative z-10 font-bold bg-gradient-to-r from-[#E8EDE4] via-[#F7F5EF] to-[#D4A373] bg-clip-text text-transparent">
        {label}
      </span>

      {/* Badge Indicator */}
      <span className="relative z-10 px-1.5 py-0.5 rounded text-[9px] uppercase font-extrabold tracking-widest bg-[#C6A15B]/20 text-[#D4A373] border border-[#C6A15B]/30 ml-0.5">
        AI
      </span>
    </motion.button>
  );
};
