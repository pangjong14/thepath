import React from 'react';
import { useApp } from '../../context/AppContext';
import { Compass, GraduationCap, MapPin, BookOpen, Scale, Sparkles, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigateTo } = useApp();

  return (
    <footer className="bg-[#344238] text-[#E8EDE4] border-t border-[#879A77]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-[#879A77]/20">
          
          {/* Brand info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigateTo('/')}>
              <div className="w-10 h-10 rounded-xl bg-[#879A77] flex items-center justify-center text-white font-bold text-xl shadow-md">
                <Compass className="w-6 h-6 stroke-[2.2]" />
              </div>
              <span className="text-2xl font-bold text-white tracking-tight font-sans">
                The<span className="text-[#A9B69C]">Path</span>
              </span>
            </div>
            <p className="text-sm text-[#A9B69C] max-w-sm leading-relaxed">
              Find Your Right Institute. Discover, search, compare, and explore top professional institutes, coaching centres, and educational opportunities.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#C6A15B] font-medium">
              <Sparkles className="w-4 h-4" />
              Empowering students with verified education guidance.
            </div>
          </div>

          {/* Column 1: Explore */}
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4 font-sans">Explore</h3>
            <ul className="space-y-2.5 text-xs text-[#A9B69C] font-medium">
              <li>
                <button onClick={() => navigateTo('/institutes')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-[#879A77]" />
                  All Institutes
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('/courses')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#879A77]" />
                  Popular Courses
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('/compare')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  <Scale className="w-3.5 h-3.5 text-[#879A77]" />
                  Compare Institutes
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('/recommendation')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#C6A15B]" />
                  Path Finder Quiz
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Platform */}
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4 font-sans">Platform & Resources</h3>
            <ul className="space-y-2.5 text-xs text-[#A9B69C] font-medium">
              <li>
                <button onClick={() => navigateTo('/institutes')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#879A77]" />
                  Institutes by District
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('/saved')} className="hover:text-white transition-colors">
                  Saved Institutes
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('/admin')} className="hover:text-white transition-colors">
                  Admin Dashboard
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Banner */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#A9B69C] gap-4">
          <p>© {new Date().getFullYear()} ThePath. Find Your Right Institute.</p>
          <div className="flex items-center gap-1">
            <span>Built for student education discovery with</span>
            <Heart className="w-3.5 h-3.5 text-[#C6A15B] fill-[#C6A15B] inline" />
          </div>
        </div>
      </div>
    </footer>
  );
};
