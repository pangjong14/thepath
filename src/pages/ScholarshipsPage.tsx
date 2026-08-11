import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { StandaloneScholarship, ScholarshipCategory } from '../types';
import { Award, Search, Filter, AlertCircle, ExternalLink, Calendar, CheckCircle, GraduationCap, Info, ArrowRight } from 'lucide-react';

export const ScholarshipsPage: React.FC = () => {
  const { scholarships, navigateTo } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<ScholarshipCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedScholarship, setSelectedScholarship] = useState<StandaloneScholarship | null>(null);

  const categories: (ScholarshipCategory | 'All')[] = [
    'All',
    'State',
    'Government',
    'Merit',
    'Need-Based',
    'Institute'
  ];

  const filteredScholarships = scholarships.filter(sch => {
    const matchesCategory = selectedCategory === 'All' || sch.category === selectedCategory;
    const matchesSearch = 
      (sch.title && sch.title.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (sch.provider && sch.provider.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (sch.eligibility && sch.eligibility.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#F7F5EF] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Header Hero */}
        <div className="bg-[#344238] text-white rounded-3xl p-8 sm:p-12 shadow-md relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-[#879A77]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 space-y-4 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-[#879A77] text-white">
              <Award className="w-3.5 h-3.5" />
              Financial Support Directory
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-serif text-white">
              Scholarships & Financial Aid in Nagaland
            </h1>
            <p className="text-sm sm:text-base text-[#E8EDE4] leading-relaxed">
              Explore state tribal post-matric grants, North Eastern Council (NEC) merit stipends, government education schemes, and institute financial aid programs for Nagaland students.
            </p>
          </div>
        </div>

        {/* Demo Disclaimer Banner */}
        <div className="bg-[#E8EDE4] border border-[#A9B69C] rounded-2xl p-4 flex items-start gap-3 text-xs text-[#263129]">
          <AlertCircle className="w-5 h-5 text-[#879A77] shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Demo Information Notice</p>
            <p className="text-slate-600 mt-0.5">
              Scholarship dates, amounts, and eligibility requirements shown below are sample reference data for demonstration purposes. Always verify official deadlines on the <a href="https://scholarships.gov.in" target="_blank" rel="noreferrer" className="underline font-semibold text-[#344238]">National Scholarship Portal (NSP)</a> or respective department portals.
            </p>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="bg-white rounded-2xl border border-[#D9DED5] p-5 shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search by scholarship title, provider, or eligibility..."
                className="w-full pl-10 pr-4 py-2.5 bg-[#F7F5EF] border border-[#D9DED5] rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#879A77] focus:bg-white"
              />
            </div>

            {/* Category Badges */}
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
                  {cat === 'All' ? 'All Schemes' : `${cat} Scholarships`}
                </button>
              ))}
            </div>

          </div>
        </div>

        {/* Scholarships Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredScholarships.map(sch => (
            <div
              key={sch.id}
              className="bg-white rounded-2xl border border-[#D9DED5] p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-5 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#E8EDE4] text-[#344238]">
                    {sch.category}
                  </span>
                  <span className="text-[11px] font-medium text-slate-500 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-[#879A77]" />
                    {sch.deadline}
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#263129] font-sans group-hover:text-[#879A77] transition-colors line-clamp-2">
                  {sch.title}
                </h3>

                <p className="text-xs font-medium text-[#879A77]">
                  {sch.provider}
                </p>

                <div className="bg-[#F7F5EF] p-3 rounded-xl border border-[#EDE9DF] space-y-1">
                  <div className="text-[11px] font-bold text-[#344238] uppercase tracking-wide">Financial Assistance</div>
                  <div className="text-sm font-extrabold text-[#344238]">{sch.amount}</div>
                </div>

                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {sch.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-500 font-medium">
                  Mode: <strong className="text-slate-800">{sch.applicationMode}</strong>
                </span>

                <button
                  onClick={() => setSelectedScholarship(sch)}
                  className="px-3.5 py-1.5 bg-[#879A77] hover:bg-[#344238] text-white text-xs font-bold rounded-xl transition-colors flex items-center gap-1"
                >
                  View Details
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredScholarships.length === 0 && (
          <div className="bg-white rounded-2xl p-12 text-center border border-[#D9DED5] space-y-3">
            <Award className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="text-base font-bold text-[#263129]">No scholarships found</h3>
            <p className="text-xs text-slate-500">Try adjusting your category filter or search keywords.</p>
          </div>
        )}

      </div>

      {/* Scholarship Detail Modal */}
      {selectedScholarship && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto border border-[#D9DED5] relative">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase bg-[#E8EDE4] text-[#344238]">
                  {selectedScholarship.category} Scholarship
                </span>
                <h2 className="text-lg font-bold text-[#263129] font-sans mt-2">
                  {selectedScholarship.title}
                </h2>
                <p className="text-xs text-[#879A77] font-medium">{selectedScholarship.provider}</p>
              </div>
              <button
                onClick={() => setSelectedScholarship(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700 bg-slate-100 rounded-full"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="bg-[#E8EDE4] p-4 rounded-2xl text-[#263129]">
                <div className="font-bold text-xs text-[#344238]">Award Amount</div>
                <div className="text-base font-extrabold mt-0.5">{selectedScholarship.amount}</div>
              </div>

              <div>
                <h4 className="font-bold text-[#263129] mb-1">Eligibility Criteria</h4>
                <p className="text-slate-600 leading-relaxed bg-[#F7F5EF] p-3 rounded-xl border border-[#EDE9DF]">
                  {selectedScholarship.eligibility}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-[#263129] mb-1">Description</h4>
                <p className="text-slate-600 leading-relaxed">
                  {selectedScholarship.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-slate-700 font-medium">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="block text-[10px] text-slate-400 font-bold uppercase">Application Mode</span>
                  {selectedScholarship.applicationMode}
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="block text-[10px] text-slate-400 font-bold uppercase">Target Deadline</span>
                  {selectedScholarship.deadline}
                </div>
              </div>

              {selectedScholarship.officialPortalUrl && (
                <a
                  href={selectedScholarship.officialPortalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 bg-[#344238] hover:bg-[#879A77] text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-colors text-xs shadow-xs"
                >
                  <span>Visit Official Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
