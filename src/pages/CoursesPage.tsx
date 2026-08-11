import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Building2, ArrowRight, Search, Sparkles, X } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/mockData';

export const CoursesPage: React.FC = () => {
  const { institutes, navigateTo } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Competitive Exam Coaching', 'Computer & IT', 'Skill Development', 'Technical & Industrial', 'Professional Training', 'Language & Communication'];

  const filteredCategories = (SKILL_CATEGORIES || []).filter((cat: any) => {
    if (selectedCategory !== 'All' && cat.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = cat.name && cat.name.toLowerCase().includes(q);
      const matchDesc = cat.description && cat.description.toLowerCase().includes(q);
      if (!matchName && !matchDesc) return false;
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8EDE4] border border-[#A9B69C]/40 text-[#344238] text-xs font-bold">
          <Sparkles className="w-4 h-4 text-[#C6A15B]" />
          <span>Skill & Training Categories</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#263129] font-sans tracking-tight">
          Explore Popular <span className="text-[#879A77]">Training Paths</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
          Discover the top skills in demand and find the best coaching centres and training institutes offering them in Nagaland.
        </p>

        {/* Search Bar */}
        <div className="relative max-w-xl mx-auto">
          <form 
            onSubmit={(e) => e.preventDefault()}
            className="flex items-center bg-white rounded-2xl shadow-sm border border-slate-200 p-1.5 focus-within:border-[#879A77] focus-within:ring-2 focus-within:ring-[#E8EDE4] transition-all"
          >
            <Search className="w-5 h-5 text-[#879A77] ml-3 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search category or skill (e.g., NPSC, Web Development)..."
              className="w-full px-3 py-2 text-xs font-medium bg-transparent focus:outline-none text-slate-900"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="p-1.5 text-slate-400 hover:text-slate-600 mr-1"
                title="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="submit"
              className="px-4 py-2 bg-[#879A77] hover:bg-[#344238] text-white text-xs font-bold rounded-xl shadow-sm transition-colors shrink-0 flex items-center gap-1.5 ml-1 active:scale-95"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Search</span>
            </button>
          </form>
        </div>

        {/* Category Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap pt-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all ${
                selectedCategory === cat
                  ? 'bg-[#344238] text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Course Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCategories.map((cat: any) => {
          // Calculate matching institutes count dynamically
          const matchingCount = institutes.filter(inst => 
            (inst.skills && Array.isArray(inst.skills) && inst.skills.some(s => s && cat.name && s.toLowerCase().includes(cat.name.toLowerCase()))) ||
            (inst.coursesList && Array.isArray(inst.coursesList) && inst.coursesList.some(cl => cl && cl.name && cat.name && cl.name.toLowerCase().includes(cat.name.toLowerCase())))
          ).length || cat.popularInstitutesCount;

          return (
            <div
              key={cat.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md hover:border-[#879A77] transition-all flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-[#E8EDE4] text-[#344238] rounded-lg">
                    {cat.category}
                  </span>
                  <span className="text-xs text-slate-500 font-semibold flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5 text-[#879A77]" />
                    {matchingCount} Institutes
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-[#879A77] transition-colors font-sans">
                  {cat.name}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              {/* Action */}
              <button
                onClick={() => navigateTo('/institutes', { query: cat.name })}
                className="w-full py-2.5 px-4 bg-[#879A77] hover:bg-[#344238] text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2"
              >
                <span>Find Training Centers</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
