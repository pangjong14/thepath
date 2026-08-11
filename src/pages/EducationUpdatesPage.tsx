import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { EducationUpdate } from '../types';
import { Bell, Search, Filter, Calendar, ExternalLink, AlertCircle, ArrowLeft, Tag, BookOpen } from 'lucide-react';

export const EducationUpdatesPage: React.FC = () => {
  const { educationUpdates, navigateTo } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Admission', 'Counseling', 'Scholarship', 'News'];

  const filteredUpdates = educationUpdates.filter(up => {
    const matchesCategory = selectedCategory === 'All' || up.category === selectedCategory;
    const matchesSearch = 
      (up.title && up.title.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (up.summary && up.summary.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (up.source && up.source.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#F7F5EF] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Header Hero */}
        <div className="bg-[#344238] text-white rounded-3xl p-8 sm:p-12 shadow-md relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-[#879A77]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 space-y-4 max-w-3xl">
            <button
              onClick={() => navigateTo('/')}
              className="text-xs font-bold text-[#E8EDE4] hover:text-white inline-flex items-center gap-1 mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Home
            </button>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-[#879A77] text-white">
              <Bell className="w-3.5 h-3.5" />
              Live Education Circulars & News
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-serif text-white">
              Latest Education Updates in Nagaland
            </h1>
            <p className="text-sm sm:text-base text-[#E8EDE4] leading-relaxed">
              Official circulars, admission deadlines, competitive exam notices, and scholarship announcements across Nagaland training institutes.
            </p>
          </div>
        </div>

        {/* Demo Disclaimer Banner */}
        <div className="bg-[#E8EDE4] border border-[#A9B69C] rounded-2xl p-4 flex items-start gap-3 text-xs text-[#263129]">
          <AlertCircle className="w-5 h-5 text-[#879A77] shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Sample Circulars Notice</p>
            <p className="text-slate-600 mt-0.5">
              These educational announcements and dates are sample demo entries provided for reference. Check official institution websites or DTE Nagaland portals for binding academic circulars.
            </p>
          </div>
        </div>

        {/* Search & Category Filter */}
        <div className="bg-white rounded-2xl border border-[#D9DED5] p-5 shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search updates by keyword, institute, or exam..."
                className="w-full pl-10 pr-4 py-2.5 bg-[#F7F5EF] border border-[#D9DED5] rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#879A77] focus:bg-white"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
              <Filter className="w-4 h-4 text-[#879A77] shrink-0 mr-1" />
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? 'bg-[#344238] text-white shadow-xs'
                      : 'bg-[#EDE9DF] text-[#263129] hover:bg-[#D9DED5]'
                  }`}
                >
                  {cat === 'All' ? 'All Updates' : cat}
                </button>
              ))}
            </div>

          </div>
        </div>

        {/* Updates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUpdates.map(up => (
            <div
              key={up.id}
              className={`bg-white rounded-2xl border p-6 shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md transition-all ${
                up.isImportant ? 'border-[#879A77] ring-1 ring-[#879A77]/30' : 'border-[#D9DED5]'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                    up.isImportant ? 'bg-[#344238] text-white' : 'bg-[#E8EDE4] text-[#344238]'
                  }`}>
                    {up.category}
                  </span>
                  <span className="text-[11px] font-medium text-slate-500 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-[#879A77]" />
                    {up.date}
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#263129] font-sans leading-snug">
                  {up.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {up.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-[#879A77] font-semibold truncate max-w-[180px]">
                  Source: {up.source}
                </span>

                {up.linkUrl ? (
                  <a
                    href={up.linkUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 bg-[#879A77] hover:bg-[#344238] text-white text-xs font-bold rounded-xl transition-colors flex items-center gap-1 shrink-0"
                  >
                    <span>Read Circular</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="text-[10px] text-slate-400 font-medium">Official Bulletin</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredUpdates.length === 0 && (
          <div className="bg-white rounded-2xl p-12 text-center border border-[#D9DED5] space-y-3">
            <Bell className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="text-base font-bold text-[#263129]">No updates found</h3>
            <p className="text-xs text-slate-500">Try adjusting your search filter or category selection.</p>
          </div>
        )}

      </div>
    </div>
  );
};
