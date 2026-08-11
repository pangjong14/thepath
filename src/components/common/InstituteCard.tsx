import React from 'react';
import { Institute } from '../../types';
import { useApp } from '../../context/AppContext';
import { Star, MapPin, Bookmark, Scale, ArrowRight, Building2, Check, ExternalLink } from 'lucide-react';

interface InstituteCardProps {
  institute: Institute;
  compact?: boolean;
}

export const InstituteCard: React.FC<InstituteCardProps> = ({ institute, compact = false }) => {
  const { navigateTo, isSaved, toggleSaveInstitute, isCompared, toggleCompareInstitute } = useApp();

  const saved = isSaved(institute.id);
  const compared = isCompared(institute.id);

  const formatCurrency = (amount: number) => {
    if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(2).replace(/\.00$/, '')} Lakh`;
    }
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  return (
    <div className="bg-white rounded-2xl border border-[#D9DED5] shadow-xs hover:shadow-md hover:border-[#879A77] transition-all duration-200 flex flex-col overflow-hidden group">
      
      {/* Cover Image & Badges */}
      <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-[#E8EDE4]">
        <img
          src={institute.coverImage || '/imperial.jpg'}
          alt={institute.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.onerror = null;
            if (institute.id === 'inst-imperial') {
              target.src = '/imperial.jpg';
            } else {
              target.src = 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&auto=format&fit=crop&q=80';
            }
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#263129]/80 via-[#263129]/20 to-transparent" />

        {/* Top Floating Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <span className={`px-2.5 py-1 text-[11px] font-bold rounded-lg backdrop-blur-md shadow-xs pointer-events-auto ${
            institute.type === 'Government' 
              ? 'bg-[#344238]/90 text-white border border-[#A9B69C]/40'
              : institute.type === 'Private'
              ? 'bg-[#879A77]/90 text-white border border-[#E8EDE4]/40'
              : 'bg-[#C6A15B]/90 text-white border border-white/40'
          }`}>
            {institute.type}
          </span>

          <div className="flex items-center gap-1.5 pointer-events-auto">
            {/* Compare Checkbox Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleCompareInstitute(institute.id);
              }}
              className={`p-2 rounded-xl backdrop-blur-md transition-all ${
                compared 
                  ? 'bg-[#879A77] text-white shadow-sm ring-2 ring-white' 
                  : 'bg-[#263129]/70 text-white hover:bg-[#263129]/90'
              }`}
              title={compared ? 'Remove from comparison' : 'Add to compare list'}
            >
              <Scale className="w-4 h-4" />
            </button>

            {/* Save Heart / Bookmark Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleSaveInstitute(institute.id);
              }}
              className={`p-2 rounded-xl backdrop-blur-md transition-all ${
                saved 
                  ? 'bg-[#C6A15B] text-white shadow-sm' 
                  : 'bg-[#263129]/70 text-white hover:bg-[#263129]/90'
              }`}
              title={saved ? 'Remove bookmark' : 'Save institute'}
            >
              <Bookmark className={`w-4 h-4 ${saved ? 'fill-white' : ''}`} />
            </button>
          </div>
        </div>

        {/* Bottom Logo & Title over image */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end gap-3 pointer-events-none">
          <div className="text-white min-w-0">
            <span className="text-[11px] font-semibold text-[#E8EDE4] block truncate">
              {institute.accreditation}
            </span>
          </div>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Rating & Location */}
          <div className="flex items-center justify-between text-xs mb-2">
            <div className="flex items-center gap-1 text-[#6B746D] font-medium truncate">
              <MapPin className="w-3.5 h-3.5 text-[#879A77] shrink-0" />
              <span className="truncate">{institute.district ? `${institute.city}, ${institute.district}` : institute.location}</span>
            </div>
            
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#EDE9DF] text-[#344238] border border-[#D9DED5] font-bold text-xs shrink-0">
              <Star className="w-3.5 h-3.5 fill-[#C6A15B] text-[#C6A15B]" />
              <span>{institute.rating}</span>
              <span className="text-[10px] text-[#6B746D] font-normal">({institute.reviewCount})</span>
            </div>
          </div>

          {/* Institute Title */}
          <h3 
            onClick={() => navigateTo('/institute', { id: institute.id })}
            className="text-base font-bold text-[#263129] hover:text-[#879A77] transition-colors line-clamp-2 cursor-pointer font-sans leading-snug"
          >
            {institute.name}
          </h3>

          <p className="text-xs text-[#6B746D] mt-1.5 line-clamp-2 leading-relaxed">
            {institute.tagline || institute.description}
          </p>

          {/* Fees & Placement Badge Row */}
          <div className="mt-3 py-2 px-3 bg-[#F7F5EF] rounded-xl border border-[#D9DED5] flex items-center justify-between text-xs">
            <div>
              <span className="text-[10px] text-[#6B746D] block uppercase tracking-wider font-semibold">Annual Fee</span>
              <span className="font-bold text-[#263129] text-xs">
                {formatCurrency(institute.minFees)} - {formatCurrency(institute.maxFees)}
              </span>
            </div>
            {institute.placement?.avgPackage && (
              <div className="text-right border-l border-[#D9DED5] pl-3">
                <span className="text-[10px] text-[#6B746D] block uppercase tracking-wider font-semibold">Avg Package</span>
                <span className="font-bold text-[#344238] text-xs">{institute.placement.avgPackage}</span>
              </div>
            )}
          </div>

          {/* Popular Courses Pills */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {(institute.popularCourses || []).slice(0, 3).map((course, i) => (
              <span
                key={i}
                className="px-2 py-0.5 text-[11px] font-medium bg-[#E8EDE4] text-[#344238] rounded-md truncate max-w-[150px]"
              >
                {course}
              </span>
            ))}
            {(institute.popularCourses?.length || 0) > 3 && (
              <span className="px-1.5 py-0.5 text-[10px] font-medium text-[#6B746D]">
                +{(institute.popularCourses?.length || 0) - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons Footer */}
        <div className="pt-2 border-t border-[#D9DED5] flex items-center justify-between gap-2">
          <button
            onClick={() => toggleCompareInstitute(institute.id)}
            className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all flex items-center gap-1.5 ${
              compared
                ? 'bg-[#E8EDE4] border-[#879A77] text-[#344238]'
                : 'border-[#D9DED5] hover:bg-[#F7F5EF] text-[#344238]'
            }`}
          >
            {compared ? <Check className="w-3.5 h-3.5 text-[#879A77]" /> : <Scale className="w-3.5 h-3.5 text-[#6B746D]" />}
            {compared ? 'Compared' : 'Compare'}
          </button>

          <button
            onClick={() => navigateTo('/institute', { id: institute.id })}
            className="flex-1 py-2 px-3 text-xs font-semibold text-white bg-[#879A77] hover:bg-[#344238] active:bg-[#263129] rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1 group/btn"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </div>
  );
};
