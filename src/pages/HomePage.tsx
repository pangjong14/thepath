import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { InstituteCard } from '../components/common/InstituteCard';
import { NAGALAND_DISTRICTS, EDUCATION_UPDATES } from '../data/mockData';
import { 
  Search, MapPin, Building2, BookOpen, GraduationCap, Users, 
  ArrowRight, Sparkles, Bell, Star
} from 'lucide-react';
import heroBg from '../new.png';

export const HomePage: React.FC = () => {
  const { institutes, reviews, navigateTo } = useApp();

  const [courseQuery, setCourseQuery] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('All');
  const [selectedType, setSelectedType] = useState('All');

  const popularSearchPills = [
    { label: 'BCA in Dimapur', course: 'BCA', district: 'Dimapur' },
    { label: 'B.Tech in Kohima', course: 'B.Tech', district: 'Kohima' },
    { label: 'NPSC Coaching', course: 'NPSC Coaching', district: '' },
    { label: 'Government ITI', course: '', district: '', type: 'Government' },
    { label: 'Tally & GST', course: 'Tally', district: '' },
  ];

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigateTo('/institutes', {
      query: courseQuery,
      district: selectedDistrict === 'All' ? '' : selectedDistrict,
      type: selectedType === 'All' ? '' : selectedType
    });
  };

  const handlePillClick = (pill: { course: string; district: string; type?: string }) => {
    setCourseQuery(pill.course);
    if (pill.district) setSelectedDistrict(pill.district);
    if (pill.type) setSelectedType(pill.type);
    navigateTo('/institutes', {
      query: pill.course,
      district: pill.district,
      type: pill.type || ''
    });
  };

  const featuredInstitutes = institutes.filter(i => i.featured).slice(0, 6);

  const featuredDistrictsData = [
    { name: 'Dimapur', count: '28+ Institutes', popular: 'BCA, B.Com,\nB.Tech' },
    { name: 'Kohima', count: '35+ Institutes', popular: 'BA, BSc,\nNursing' },
    { name: 'Mokokchung', count: '18+ Institutes', popular: 'BA, B.Com,\nB.Ed' },
    { name: 'Tuensang', count: '15+ Institutes', popular: 'BA, BSc,\nD.El.Ed' },
    { name: 'Wokha', count: '14+ Institutes', popular: 'BA, B.Com,\nB.Ed' },
  ];

  return (
    <div className="space-y-16 pb-16 bg-[#F7F5EF] text-[#263129]">
      
      {/* ==================== 1. HERO SECTION ==================== */}
      <section 
        className="relative pt-32 md:pt-40 pb-[20vh] md:pb-[25vh] overflow-hidden shadow-[inset_0_0_120px_rgba(0,0,0,0.4)] min-h-[85vh] flex flex-col justify-center"
        style={{
          backgroundImage: `
            radial-gradient(circle at 10% 0%, rgba(160, 180, 160, 0.4) 0%, transparent 40%),
            linear-gradient(to bottom right, rgba(28, 38, 33, 0.7), rgba(81, 100, 84, 0.4)),
            url(${heroBg})
          `,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay, multiply, normal'
        }}
      >
        {/* Decorative Pixel Edge Patterns */}
        <div 
          className="absolute inset-y-0 left-0 w-1/3 md:w-1/3 pointer-events-none z-10 mix-blend-overlay" 
          style={{ 
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/200/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Crect x='0' y='0' width='2' height='2' fill='%23ffffff' fill-opacity='0.8'/%3E%3C/svg%3E")`,
            maskImage: 'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)',
            WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)'
          }}
        />
        <div 
          className="absolute inset-y-0 right-0 w-1/3 md:w-1/3 pointer-events-none z-10 mix-blend-overlay" 
          style={{ 
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/200/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Crect x='0' y='0' width='2' height='2' fill='%23ffffff' fill-opacity='0.8'/%3E%3C/svg%3E")`,
            maskImage: 'linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)',
            WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)'
          }}
        />

        {/* Royal texture overlay (Noise + Grain) */}
        <div 
          className="absolute inset-0 opacity-[0.25] mix-blend-color-burn pointer-events-none" 
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/200/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
        
        {/* Hero Content Grid (Left Aligned) */}
        <div className="w-full px-4 sm:px-8 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center -mt-12 md:-mt-[10vh]">
            
            {/* LEFT COLUMN */}
            <div className="lg:col-span-8 space-y-6 text-left pt-8 lg:pt-12">
              
              {/* Premium Stacked Headline */}
              <div className="space-y-6">
                <h1 className="text-4xl sm:text-5xl lg:text-[5rem] font-extrabold tracking-tight font-sans leading-[1.05] text-white drop-shadow-lg [text-shadow:_0_4px_24px_rgb(0_0_0_/_60%)]">
                  Find the <span className="font-serif italic font-bold text-[#FFD700] relative inline-block px-2">
                    Right Path
                    <svg className="absolute -bottom-1.5 left-0 w-full h-3 text-[#FFD700]/70" viewBox="0 0 100 10" preserveAspectRatio="none">
                      <path d="M0 8 Q 50 10 100 2" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round"/>
                    </svg>
                  </span><br />
                  for Your Future.
                </h1>
                
                <p className="text-base sm:text-lg text-white font-medium leading-relaxed max-w-xl border-l-4 border-[#FFD700] pl-4 drop-shadow-md">
                  Discover coaching centres and training institutes.
                </p>

                {/* Hero Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
                  <button
                    onClick={() => navigateTo('/institutes')}
                    className="px-6 py-3 bg-[#879A77] hover:bg-[#344238] text-white text-xs sm:text-sm font-bold rounded-xl shadow-md transition-all flex items-center gap-2 border border-white/20 active:scale-95"
                  >
                    <span>Explore Institutes</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => navigateTo('/login')}
                    className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-bold rounded-xl transition-all flex items-center gap-2 border border-white/20 backdrop-blur-md active:scale-95"
                  >
                    <span>Get Started</span>
                    <Sparkles className="w-4 h-4 text-[#FFD700]" />
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ==================== FLOATING STATISTICS STRIP ==================== */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 sm:-mt-40 md:-mt-44 relative z-20">
        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-lg border border-white/50">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-0 divide-y sm:divide-y-0 sm:divide-x divide-[#D9DED5]">
            
            {/* Stat 1 */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2 sm:gap-3 px-2 sm:px-4 text-center sm:text-left">
              <div className="w-8 h-8 rounded-full bg-[#E8EDE4] text-[#344238] flex items-center justify-center shrink-0">
                <Building2 className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-extrabold text-[#263129] font-sans">100+</div>
                <div className="text-[10px] font-bold text-[#263129] mt-0.5">Institutes</div>
                <div className="text-[9px] text-[#6B746D] mt-0.5">Across the State</div>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2 sm:gap-3 px-2 sm:px-4 text-center sm:text-left pt-4 sm:pt-0">
              <div className="w-8 h-8 rounded-full bg-[#E8EDE4] text-[#344238] flex items-center justify-center shrink-0">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-extrabold text-[#263129] font-sans">50+</div>
                <div className="text-[10px] font-bold text-[#263129] mt-0.5">Courses</div>
                <div className="text-[9px] text-[#6B746D] mt-0.5">Wide range of options</div>
              </div>
            </div>

            {/* Stat 4 */}
            <div className="flex flex-col sm:flex-row items-center sm:items-center justify-center sm:justify-start gap-2 sm:gap-3 px-2 sm:px-4 text-center sm:text-left pt-4 sm:pt-0">
              <div className="text-xs sm:text-sm font-bold text-[#263129] font-sans">
                2026 - 08 - 10
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Spacer for Floating Stats Card */}
      <div className="pt-24 sm:pt-32 md:pt-36" />



      {/* ==================== 3. FEATURED INSTITUTES ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 pt-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[#879A77] uppercase tracking-wider font-sans">Handpicked Higher Education</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#263129] font-sans mt-0.5">Featured Institutions</h2>
            <p className="text-xs sm:text-sm text-[#6B746D] mt-1">Top rated government ITIs and accredited private coaching centres.</p>
          </div>
          <button
            onClick={() => navigateTo('/institutes')}
            className="px-4 py-2 text-xs font-bold text-[#344238] hover:bg-[#E8EDE4] rounded-xl transition-colors flex items-center gap-1.5 self-start sm:self-auto border border-[#D9DED5] bg-white"
          >
            <span>View All Institutes</span>
            <ArrowRight className="w-4 h-4 text-[#879A77]" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 items-center">
          <div className="max-w-md w-full">
            {featuredInstitutes.slice(0, 1).map(inst => (
              <InstituteCard key={inst.id} institute={inst} />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 4. PATHFINDER QUIZ CTA BANNER ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#344238] text-white rounded-3xl p-8 sm:p-12 shadow-md relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="relative z-10 space-y-3 max-w-xl text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-[#879A77] text-white">
              <Sparkles className="w-3.5 h-3.5 text-[#C6A15B]" />
              Smart Path Finder
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-serif text-white leading-tight">
              Unsure which training centre or course matches your needs?
            </h2>
            <p className="text-xs sm:text-sm text-[#E8EDE4] leading-relaxed">
              Take our 2-minute guided pathway quiz to filter institutes by budget, hosteling needs, NBSE/HSSLC percentage, and preferred district.
            </p>
          </div>

          <div className="relative z-10 shrink-0">
            <button
              onClick={() => navigateTo('/recommendation')}
              className="px-6 py-3.5 bg-[#879A77] hover:bg-[#A9B69C] text-white text-xs font-bold rounded-xl shadow-md transition-colors flex items-center gap-2"
            >
              <span>Start Path Quiz</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ==================== 5. LATEST EDUCATION CIRCULARS & UPDATES ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="bg-[#E8EDE4]/60 rounded-3xl p-6 sm:p-8 border border-[#D9DED5]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#879A77] text-white flex items-center justify-center font-bold">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#879A77] uppercase tracking-wider font-sans">Official Announcements</span>
                <h2 className="text-xl sm:text-2xl font-bold text-[#263129] font-sans">Latest Education Updates</h2>
              </div>
            </div>

            <button
              onClick={() => navigateTo('/updates')}
              className="px-4 py-2 bg-[#879A77] hover:bg-[#344238] text-white text-xs font-bold rounded-xl transition-colors flex items-center gap-1 shrink-0"
            >
              <span>View All Circulars</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {EDUCATION_UPDATES.slice(0, 3).map(update => (
              <div
                key={update.id}
                className="bg-white p-5 rounded-2xl border border-[#D9DED5] space-y-3 shadow-2xs hover:shadow-xs transition-shadow text-left"
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className="px-2 py-0.5 rounded font-bold uppercase bg-[#E8EDE4] text-[#344238]">
                    {update.category}
                  </span>
                  <span className="text-slate-500 font-medium">{update.date}</span>
                </div>
                <h3 className="text-sm font-bold text-[#263129] font-sans leading-snug">
                  {update.title}
                </h3>
                <p className="text-xs text-[#6B746D] line-clamp-2 leading-relaxed">
                  {update.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>



    </div>
  );
};
