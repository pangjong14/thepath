import React, { useState, useMemo, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { InstituteCard } from '../components/common/InstituteCard';
import { EmptyState } from '../components/common/EmptyState';
import { FilterState } from '../types';
import { NAGALAND_DISTRICTS } from '../data/mockData';
import { Search, Filter, X, SlidersHorizontal, RotateCcw, MapPin, Building, GraduationCap, DollarSign, Star, Home, Compass, Loader2 } from 'lucide-react';

export const InstitutesPage: React.FC = () => {
  const { institutes, routeParams } = useApp();

  const [filters, setFilters] = useState<FilterState>({
    query: routeParams.query || '',
    location: routeParams.location || '',
    district: routeParams.district || '',
    course: routeParams.course || '',
    instituteType: routeParams.type || '',
    minFees: 0,
    maxFees: 1500000,
    minRating: 0,
    govtPrivate: 'All',
    studyMode: 'All',
    hostelOnly: false,
    entranceExam: '',
    sortBy: 'relevance'
  });

  const [searchInput, setSearchInput] = useState(routeParams.query || filters.query || '');
  const [isSearching, setIsSearching] = useState(false);

  const executeSearch = (queryToApply?: string) => {
    const q = queryToApply !== undefined ? queryToApply : searchInput;
    setIsSearching(true);
    setShowSuggestions(false);
    setFilters(prev => ({ ...prev, query: q }));
    setTimeout(() => {
      setIsSearching(false);
    }, 400);
  };

  // Sync initial route params if changed externally
  useEffect(() => {
    if (
      routeParams.query !== undefined ||
      routeParams.location !== undefined ||
      routeParams.district !== undefined ||
      routeParams.type !== undefined
    ) {
      setFilters(prev => ({
        ...prev,
        query: routeParams.query || prev.query,
        location: routeParams.location || prev.location,
        district: routeParams.district || prev.district,
        instituteType: routeParams.type || prev.instituteType
      }));
      if (routeParams.query !== undefined) {
        setSearchInput(routeParams.query);
      }
    }
  }, [routeParams]);

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Search suggestions auto-complete logic
  const [showSuggestions, setShowSuggestions] = useState(false);
  const courseSuggestions = [
    'BCA', 'B.Tech', 'B.Sc Computer Science', 'Computer Science',
    'Nursing', 'MBBS', 'B.Sc Agriculture', 'B.Com', 'MA English', 'Civil Engineering',
    'B.V.Sc Veterinary', 'Polytechnic ITI', 'UPSC Coaching', 'Dimapur', 'Kohima', 'Lumami'
  ];

  const filteredSuggestions = useMemo(() => {
    if (!searchInput.trim()) return [];
    const q = searchInput.toLowerCase();
    return courseSuggestions.filter(s => s.toLowerCase().includes(q)).slice(0, 5);
  }, [searchInput]);

  // Dynamic Filtering Logic
  const filteredInstitutes = useMemo(() => {
    return institutes.filter(inst => {
      // Query filter over name, shortName, courses, description, city, state, district
      if (filters.query.trim()) {
        const q = filters.query.toLowerCase();
        const matchesName = (inst.name && inst.name.toLowerCase().includes(q)) || (inst.shortName && inst.shortName.toLowerCase().includes(q));
        const matchesDesc = (inst.description && inst.description.toLowerCase().includes(q)) || (inst.tagline && inst.tagline.toLowerCase().includes(q));
        const matchesPopularCourses = inst.popularCourses && Array.isArray(inst.popularCourses) && inst.popularCourses.some(c => c && c.toLowerCase().includes(q));
        const matchesCoursesList = inst.coursesList && Array.isArray(inst.coursesList) && inst.coursesList.some(c => c && c.name && c.name.toLowerCase().includes(q));
        const matchesSkills = inst.skills && Array.isArray(inst.skills) && inst.skills.some(s => s && s.toLowerCase().includes(q));
        const matchesCityState = (inst.city && inst.city.toLowerCase().includes(q)) || (inst.state && inst.state.toLowerCase().includes(q)) || (inst.district && inst.district.toLowerCase().includes(q)) || (inst.location && inst.location.toLowerCase().includes(q));
        if (!matchesName && !matchesDesc && !matchesPopularCourses && !matchesCoursesList && !matchesSkills && !matchesCityState) {
          return false;
        }
      }

      // District filter
      if (filters.district) {
        const dist = filters.district.toLowerCase();
        const inDistrict = inst.district && inst.district.toLowerCase().includes(dist);
        const inCity = inst.city && inst.city.toLowerCase().includes(dist);
        if (!inDistrict && !inCity) return false;
      }

      // Location filter
      if (filters.location) {
        const loc = filters.location.toLowerCase();
        const inState = inst.state && inst.state.toLowerCase().includes(loc);
        const inCity = inst.city && inst.city.toLowerCase().includes(loc);
        const inLoc = inst.location && inst.location.toLowerCase().includes(loc);
        if (!inState && !inCity && !inLoc) return false;
      }

      // Institute Type filter (checks type, categoryTypes, or popularCourses)
      if (filters.instituteType) {
        const targetType = filters.instituteType.toLowerCase();
        const typeMatch = inst.type && inst.type.toLowerCase().includes(targetType);
        const categoryMatch = inst.categoryTypes && Array.isArray(inst.categoryTypes) && inst.categoryTypes.some(c => c && c.toLowerCase().includes(targetType));
        const courseMatch = inst.popularCourses && Array.isArray(inst.popularCourses) && inst.popularCourses.some(pc => pc && pc.toLowerCase().includes(targetType));
        
        let nameMatch = false;
        if (targetType === 'autonomous institution') {
          nameMatch = inst.name && inst.name.toLowerCase().includes('autonomous');
        }

        if (!typeMatch && !categoryMatch && !courseMatch && !nameMatch) {
          return false;
        }
      }

      // Govt vs Private filter
      if (filters.govtPrivate === 'Government' && inst.type !== 'Government') return false;
      if (filters.govtPrivate === 'Private' && inst.type !== 'Private') return false;

      // Fees filter
      if (inst.minFees > filters.maxFees || inst.maxFees < filters.minFees) {
        return false;
      }

      // Rating filter
      if (filters.minRating > 0 && inst.rating < filters.minRating) {
        return false;
      }

      // Study Mode filter
      if (filters.studyMode !== 'All' && inst.studyMode !== filters.studyMode) {
        return false;
      }

      // Hostel requirement
      if (filters.hostelOnly && !inst.hostelAvailable) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'rating' || filters.sortBy === 'highestRated') return b.rating - a.rating;
      if (filters.sortBy === 'lowestFee') return a.minFees - b.minFees;
      if (filters.sortBy === 'highestFee') return b.maxFees - a.maxFees;
      if (filters.sortBy === 'popularity') return b.reviewCount - a.reviewCount;
      return 0; // relevance / default
    });
  }, [institutes, filters]);

  const resetFilters = () => {
    setSearchInput('');
    setFilters({
      query: '',
      location: '',
      district: '',
      course: '',
      instituteType: '',
      minFees: 0,
      maxFees: 1500000,
      minRating: 0,
      govtPrivate: 'All',
      studyMode: 'All',
      hostelOnly: false,
      entranceExam: '',
      sortBy: 'relevance'
    });
  };

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.query) count++;
    if (filters.location) count++;
    if (filters.district) count++;
    if (filters.instituteType) count++;
    if (filters.govtPrivate !== 'All') count++;
    if (filters.maxFees < 1500000) count++;
    if (filters.minRating > 0) count++;
    if (filters.studyMode !== 'All') count++;
    if (filters.hostelOnly) count++;
    return count;
  }, [filters]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-[#F7F5EF]">
      
      {/* Search Header */}
      <div className="space-y-4 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E8EDE4] text-[#344238] rounded-full text-xs font-semibold border border-[#D9DED5]">
          <Compass className="w-4 h-4 text-[#C6A15B]" />
          <span>Nagaland Education Finder</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#263129] font-sans tracking-tight">
          Find Institutes in <span className="text-[#879A77]">Nagaland</span>
        </h1>
        <p className="text-xs sm:text-sm text-[#6B746D] leading-relaxed">
          Search and filter verified professional training and coaching centres across all 16 districts of Nagaland.
        </p>

        {/* Large Main Search Bar */}
        <div className="relative max-w-2xl mx-auto">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              executeSearch();
            }}
            className="relative flex items-center bg-white rounded-2xl shadow-sm border border-[#D9DED5] p-1.5 focus-within:border-[#879A77] focus-within:ring-2 focus-within:ring-[#E8EDE4] transition-all"
          >
            <Search className="w-5 h-5 text-[#879A77] ml-3 shrink-0" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => {
                setSearchInput(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              placeholder="Search by institute name, course (BCA, B.Tech, Nursing), town..."
              className="w-full px-3 py-2 text-sm font-medium bg-transparent focus:outline-none text-[#263129] placeholder:text-[#6B746D]"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => {
                  setSearchInput('');
                  setFilters(prev => ({ ...prev, query: '' }));
                }}
                className="p-1.5 text-[#6B746D] hover:text-[#263129] mr-1"
                title="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {/* Subtle spinner indicator next to search button */}
            {isSearching && (
              <div className="flex items-center gap-1.5 px-2 text-[#879A77] font-semibold text-xs shrink-0 animate-fade-in">
                <Loader2 className="w-4 h-4 animate-spin text-[#879A77]" />
              </div>
            )}

            <button
              type="submit"
              disabled={isSearching}
              className="px-5 py-2.5 bg-[#879A77] hover:bg-[#344238] disabled:opacity-85 text-white text-xs font-bold rounded-xl shadow-sm transition-colors shrink-0 flex items-center gap-1.5 ml-1 active:scale-95"
            >
              {isSearching ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Search className="w-3.5 h-3.5" />
              )}
              <span>{isSearching ? 'Searching...' : 'Search'}</span>
            </button>
          </form>

          {/* Search Suggestions */}
          {showSuggestions && filteredSuggestions.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-xl border border-[#D9DED5] py-2 z-30 text-left">
              <p className="px-4 py-1 text-[10px] font-bold text-[#6B746D] uppercase tracking-wider">Suggested Searches</p>
              {filteredSuggestions.map((s, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setSearchInput(s);
                    executeSearch(s);
                  }}
                  className="w-full px-4 py-2 text-xs text-[#263129] hover:bg-[#E8EDE4] hover:text-[#344238] text-left flex items-center justify-between font-medium"
                >
                  <span>{s}</span>
                  <Search className="w-3.5 h-3.5 text-[#6B746D]" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Grid: Sidebar Filters + Results */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* DESKTOP FILTER SIDEBAR */}
        <aside className="hidden lg:block bg-white rounded-3xl border border-[#D9DED5] p-6 shadow-xs sticky top-24 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#D9DED5]">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5 text-[#879A77]" />
              <h3 className="text-base font-bold text-[#263129] font-sans">Filters</h3>
              {activeFilterCount > 0 && (
                <span className="px-2 py-0.5 text-xs font-bold bg-[#879A77] text-white rounded-full">
                  {activeFilterCount}
                </span>
              )}
            </div>
            {activeFilterCount > 0 && (
              <button
                onClick={resetFilters}
                className="text-xs text-[#879A77] hover:text-[#344238] font-semibold flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            )}
          </div>

          {/* Filter 1: Nagaland District */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#263129] flex items-center gap-1.5 font-sans">
              <MapPin className="w-3.5 h-3.5 text-[#879A77]" />
              Nagaland District
            </label>
            <select
              value={filters.district}
              onChange={(e) => setFilters({ ...filters, district: e.target.value })}
              className="w-full text-xs font-medium p-2.5 rounded-xl border border-[#D9DED5] bg-[#F7F5EF] focus:bg-white focus:border-[#879A77] focus:outline-none text-[#263129]"
            >
              <option value="">All Nagaland Districts (16)</option>
              {NAGALAND_DISTRICTS.map(dist => (
                <option key={dist.id} value={dist.name}>
                  {dist.name} District
                </option>
              ))}
            </select>
          </div>

          {/* Filter 2: Govt vs Private */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#263129] flex items-center gap-1.5 font-sans">
              <Building className="w-3.5 h-3.5 text-[#879A77]" />
              Governance Type
            </label>
            <div className="grid grid-cols-3 gap-1 bg-[#F7F5EF] p-1 rounded-xl border border-[#D9DED5]">
              {(['All', 'Government', 'Private'] as const).map(type => (
                <button
                  key={type}
                  onClick={() => setFilters({ ...filters, govtPrivate: type })}
                  className={`py-1.5 text-[11px] font-bold rounded-lg transition-all ${
                    filters.govtPrivate === type
                      ? 'bg-white text-[#344238] shadow-xs border border-[#D9DED5]'
                      : 'text-[#6B746D] hover:text-[#263129]'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Filter 2b: Detailed Institute Category */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#263129] flex items-center gap-1.5 font-sans">
              <GraduationCap className="w-3.5 h-3.5 text-[#879A77]" />
              Institute Category
            </label>
            <select
              value={filters.instituteType}
              onChange={(e) => setFilters({ ...filters, instituteType: e.target.value })}
              className="w-full text-xs font-medium p-2.5 rounded-xl border border-[#D9DED5] bg-[#F7F5EF] focus:bg-white focus:border-[#879A77] focus:outline-none text-[#263129]"
            >
              <option value="">All Categories & Types</option>
              <option value="Autonomous Institution">Autonomous Institution</option>
              <option value="Engineering">Professional Institutes</option>
              <option value="IT/Computer">IT & Computer Applications (BCA/MCA)</option>
              <option value="Vocational">Vocational Institutes</option>
              <option value="Coaching">Coaching Centres (NPSC / UPSC / NEET)</option>
              <option value="Skill Development">Skill Development Centres</option>
            </select>
          </div>

          {/* Filter 3: Fee Budget Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <label className="font-bold text-[#263129] flex items-center gap-1 font-sans">
                <DollarSign className="w-3.5 h-3.5 text-[#879A77]" />
                Max Annual Fee
              </label>
              <span className="font-bold text-[#879A77]">
                {filters.maxFees >= 1500000 ? 'Any Fee' : `₹${(filters.maxFees / 100000).toFixed(1)} Lakh`}
              </span>
            </div>
            <input
              type="range"
              min={10000}
              max={1500000}
              step={10000}
              value={filters.maxFees}
              onChange={(e) => setFilters({ ...filters, maxFees: Number(e.target.value) })}
              className="w-full accent-[#879A77] cursor-pointer"
            />
          </div>

          {/* Filter 4: Rating */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#263129] flex items-center gap-1.5 font-sans">
              <Star className="w-3.5 h-3.5 text-[#C6A15B] fill-[#C6A15B]" />
              Minimum Rating
            </label>
            <div className="flex gap-1.5">
              {[0, 4.0, 4.5].map(rating => (
                <button
                  key={rating}
                  onClick={() => setFilters({ ...filters, minRating: rating })}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-xl border transition-all ${
                    filters.minRating === rating
                      ? 'bg-[#E8EDE4] border-[#879A77] text-[#344238]'
                      : 'border-[#D9DED5] text-[#6B746D] hover:bg-[#F7F5EF]'
                  }`}
                >
                  {rating === 0 ? 'Any' : `${rating}+ ★`}
                </button>
              ))}
            </div>
          </div>

          {/* Filter 5: Study Mode */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#263129] flex items-center gap-1.5 font-sans">
              <GraduationCap className="w-3.5 h-3.5 text-[#879A77]" />
              Study Mode
            </label>
            <select
              value={filters.studyMode}
              onChange={(e) => setFilters({ ...filters, studyMode: e.target.value as any })}
              className="w-full text-xs font-medium p-2.5 rounded-xl border border-[#D9DED5] bg-[#F7F5EF] focus:bg-white focus:border-[#879A77] focus:outline-none text-[#263129]"
            >
              <option value="All">All Modes (Regular & Distance)</option>
              <option value="Offline">Regular Campus</option>
              <option value="Hybrid">Hybrid Mode</option>
              <option value="Online">Online / Distance</option>
            </select>
          </div>

          {/* Filter 6: Hostel Checkbox */}
          <div className="pt-2 border-t border-[#D9DED5]">
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.hostelOnly}
                onChange={(e) => setFilters({ ...filters, hostelOnly: e.target.checked })}
                className="w-4 h-4 rounded-md accent-[#879A77] text-white cursor-pointer"
              />
              <span className="text-xs font-semibold text-[#263129] flex items-center gap-1.5">
                <Home className="w-3.5 h-3.5 text-[#6B746D]" />
                Hostel Facilities Available
              </span>
            </label>
          </div>

        </aside>

        {/* RESULTS AREA */}
        <main className="lg:col-span-3 space-y-6">
          
          {/* Controls Bar */}
          <div className="bg-white p-4 rounded-2xl border border-[#D9DED5] shadow-xs flex flex-wrap items-center justify-between gap-3">
            
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden px-3 py-2 bg-[#E8EDE4] hover:bg-[#A9B69C]/40 rounded-xl text-xs font-bold text-[#344238] flex items-center gap-1.5"
              >
                <Filter className="w-4 h-4 text-[#879A77]" />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                  <span className="px-1.5 py-0.5 text-[10px] font-bold bg-[#879A77] text-white rounded-full">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <span className="text-xs font-bold text-[#263129]">
                Showing <span className="text-[#879A77]">{filteredInstitutes.length}</span> institutes
              </span>
            </div>

            {/* Sorting Dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#6B746D] hidden sm:inline">Sort by:</span>
              <select
                value={filters.sortBy}
                onChange={(e) => setFilters({ ...filters, sortBy: e.target.value as any })}
                className="text-xs font-bold bg-[#F7F5EF] border border-[#D9DED5] rounded-xl p-2 focus:outline-none focus:border-[#879A77] text-[#263129] cursor-pointer"
              >
                <option value="relevance">Relevance</option>
                <option value="rating">Highest Rating</option>
                <option value="lowestFee">Lowest Fees</option>
                <option value="highestFee">Highest Fees</option>
                <option value="popularity">Most Reviewed</option>
              </select>
            </div>

          </div>

          {/* Active Filters Pills bar */}
          {activeFilterCount > 0 && (
            <div className="flex items-center gap-2 flex-wrap text-xs">
              <span className="text-[#6B746D] font-semibold">Active Filters:</span>
              {filters.query && (
                <span className="px-2.5 py-1 bg-[#E8EDE4] text-[#344238] rounded-lg font-medium flex items-center gap-1">
                  Query: "{filters.query}"
                  <X 
                    className="w-3 h-3 cursor-pointer hover:text-red-600" 
                    onClick={() => {
                      setSearchInput('');
                      setFilters(prev => ({ ...prev, query: '' }));
                    }} 
                  />
                </span>
              )}
              {filters.district && (
                <span className="px-2.5 py-1 bg-[#E8EDE4] text-[#344238] rounded-lg font-medium flex items-center gap-1">
                  District: {filters.district}
                  <X className="w-3 h-3 cursor-pointer hover:text-red-600" onClick={() => setFilters({ ...filters, district: '' })} />
                </span>
              )}
              {filters.govtPrivate !== 'All' && (
                <span className="px-2.5 py-1 bg-[#E8EDE4] text-[#344238] rounded-lg font-medium flex items-center gap-1">
                  Type: {filters.govtPrivate}
                  <X className="w-3 h-3 cursor-pointer hover:text-red-600" onClick={() => setFilters({ ...filters, govtPrivate: 'All' })} />
                </span>
              )}
              <button
                onClick={resetFilters}
                className="text-xs text-[#879A77] hover:underline font-bold ml-1"
              >
                Clear All
              </button>
            </div>
          )}

          {/* Results Grid / List */}
          {filteredInstitutes.length === 0 ? (
            <EmptyState
              title="No institutes found in Nagaland"
              description="We couldn't find any institutes matching your criteria in Nagaland. Try adjusting your district or course search."
              actionText="Reset All Filters"
              onAction={resetFilters}
              iconType="search"
            />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredInstitutes.map(inst => (
                  <InstituteCard key={inst.id} institute={inst} />
                ))}
              </div>
            </>
          )}

        </main>

      </div>

      {/* MOBILE FILTER DRAWER MODAL */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-[#263129]/60 backdrop-blur-xs flex justify-end">
          <div className="w-full max-w-xs bg-white h-full p-6 space-y-6 overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-[#D9DED5]">
              <h3 className="text-base font-bold text-[#263129] font-sans">Filter Nagaland Institutes</h3>
              <button onClick={() => setMobileFilterOpen(false)} className="p-1 text-[#6B746D]">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Categories & Types */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#263129]">Categories & Types</label>
              <select
                value={filters.instituteType}
                onChange={(e) => setFilters({ ...filters, instituteType: e.target.value })}
                className="w-full text-xs font-medium p-2.5 rounded-xl border border-[#D9DED5] bg-[#F7F5EF]"
              >
                <option value="">All Categories & Types</option>
                <option value="Government">Government Institutions</option>
                <option value="Private">Private Institutes</option>
                <option value="Coaching Centre">Coaching Centre</option>
                <option value="Training Institute">Training Institute</option>
                <option value="Computer Institute">Computer Institute</option>
                <option value="Skill Development Centre">Skill Development Centre</option>
                <option value="ITI">ITI</option>
                <option value="Polytechnic">Polytechnic</option>
              </select>
            </div>

            {/* Govt / Private */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#263129]">Type</label>
              <div className="grid grid-cols-3 gap-1 bg-[#F7F5EF] p-1 rounded-xl">
                {(['All', 'Government', 'Private'] as const).map(type => (
                  <button
                    key={type}
                    onClick={() => setFilters({ ...filters, govtPrivate: type })}
                    className={`py-1.5 text-[11px] font-bold rounded-lg ${
                      filters.govtPrivate === type ? 'bg-white text-[#344238]' : 'text-[#6B746D]'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Fee slider */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#263129]">Max Annual Fee</label>
              <input
                type="range"
                min={10000}
                max={1500000}
                step={10000}
                value={filters.maxFees}
                onChange={(e) => setFilters({ ...filters, maxFees: Number(e.target.value) })}
                className="w-full accent-[#879A77]"
              />
            </div>

            <div className="pt-4 flex gap-2">
              <button
                onClick={resetFilters}
                className="w-1/2 py-2.5 text-xs font-bold border border-[#D9DED5] text-[#344238] rounded-xl"
              >
                Reset
              </button>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-1/2 py-2.5 text-xs font-bold bg-[#879A77] text-white rounded-xl"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
