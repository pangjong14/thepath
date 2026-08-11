import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { EmptyState } from '../components/common/EmptyState';
import { Scale, X, Plus, Star, MapPin, CheckCircle2, ArrowLeft } from 'lucide-react';

export const ComparePage: React.FC = () => {
  const { compareIds, institutes, toggleCompareInstitute, clearCompare, navigateTo } = useApp();

  const [addDropdownOpen, setAddDropdownOpen] = useState(false);
  const [pickerSearch, setPickerSearch] = useState('');

  const comparedInstitutes = institutes.filter(inst => compareIds.includes(inst.id));

  // Available institutes that are not yet selected
  const availableToAdd = institutes.filter(inst => 
    !compareIds.includes(inst.id) &&
    (inst.name.toLowerCase().includes(pickerSearch.toLowerCase()) ||
     (inst.district && inst.district.toLowerCase().includes(pickerSearch.toLowerCase())))
  );

  const formatCurrency = (amount: number) => {
    if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(2).replace(/\.00$/, '')} Lakh`;
    }
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D9DED5] pb-6">
        <div>
          <button
            onClick={() => navigateTo('/institutes')}
            className="text-xs font-bold text-[#6B746D] hover:text-[#879A77] inline-flex items-center gap-1 mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Search
          </button>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#263129] font-sans flex items-center gap-2">
            <Scale className="w-7 h-7 text-[#879A77]" />
            Compare Institutes Side-by-Side
          </h1>
          <p className="text-xs text-[#6B746D] mt-1">
            Compare up to 3 institutes across fees, accreditation, placements, hostels, and ratings.
          </p>
        </div>

        {comparedInstitutes.length > 0 && (
          <button
            onClick={clearCompare}
            className="px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50 border border-red-200 rounded-xl transition-colors self-start sm:self-auto"
          >
            Clear All Selections
          </button>
        )}
      </div>

      {comparedInstitutes.length === 0 ? (
        <EmptyState
          title="No institutes selected for comparison"
          description="Click the Compare button on any institute card to add up to 3 institutes and analyze them side-by-side."
          actionText="Browse Institutes"
          onAction={() => navigateTo('/institutes')}
          iconType="compare"
        />
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              
              {/* Header Row: Institute Names & Thumbnails */}
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="p-4 sm:p-6 w-1/4 min-w-[160px] text-slate-500 uppercase tracking-wider font-bold text-[11px]">
                    Comparison Feature
                  </th>
                  {comparedInstitutes.map(inst => (
                    <th key={inst.id} className="p-4 sm:p-6 min-w-[240px] w-1/4 border-l border-slate-200 align-top">
                      <div className="relative space-y-3">
                        <button
                          type="button"
                          onClick={() => toggleCompareInstitute(inst.id)}
                          className="absolute -top-2 -right-2 p-1.5 rounded-full bg-slate-200 hover:bg-red-500 hover:text-white text-slate-600 transition-colors cursor-pointer z-10"
                          title="Remove"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>

                        <div className="flex items-center gap-3">
                          <img
                            src={inst.logo}
                            alt={inst.name}
                            className="w-12 h-12 rounded-xl object-cover bg-white p-1 border border-slate-200 shadow-xs shrink-0"
                          />
                          <div>
                            <span className="px-2 py-0.5 text-[10px] font-bold uppercase bg-[#E8EDE4] text-[#344238] rounded-md">
                              {inst.type}
                            </span>
                            <h3 className="text-sm font-bold text-slate-900 font-sans line-clamp-2 mt-1">
                              {inst.name}
                            </h3>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => navigateTo('/institute', { id: inst.id })}
                          className="w-full py-2 bg-[#879A77] hover:bg-[#344238] text-white font-bold rounded-xl text-xs shadow-xs transition-colors cursor-pointer"
                        >
                          View Full Details
                        </button>
                      </div>
                    </th>
                  ))}

                  {/* Empty Slot to Add More */}
                  {comparedInstitutes.length < 3 && (
                    <th className="p-4 sm:p-6 min-w-[220px] w-1/4 border-l border-slate-200 align-top bg-slate-50/50">
                      <div className="border-2 border-dashed border-slate-300 rounded-2xl p-6 text-center space-y-3">
                        <p className="text-xs font-bold text-slate-600">Add another institute</p>
                        
                        <button
                          type="button"
                          onClick={() => {
                            setPickerSearch('');
                            setAddDropdownOpen(true);
                          }}
                          className="px-4 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-[#E8EDE4] hover:text-[#344238] hover:border-[#879A77] flex items-center justify-center gap-1.5 w-full shadow-xs transition-all active:scale-95 cursor-pointer"
                        >
                          <Plus className="w-4 h-4 text-[#879A77]" />
                          <span>Select Institute</span>
                        </button>
                      </div>
                    </th>
                  )}
                </tr>
              </thead>

              {/* Comparison Matrix Rows */}
              <tbody className="divide-y divide-slate-100">
                
                {/* Row 1: District & Location */}
                <tr>
                  <td className="p-4 font-bold text-slate-700 bg-slate-50/50">District & Location</td>
                  {comparedInstitutes.map(inst => (
                    <td key={inst.id} className="p-4 border-l border-slate-100 font-medium text-slate-800">
                      <div className="space-y-1">
                        <span className="inline-block px-2 py-0.5 text-[10px] font-bold bg-[#E8EDE4] text-[#344238] rounded-md">
                          {inst.district || 'Nagaland'}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs text-slate-600">
                          <MapPin className="w-3.5 h-3.5 text-[#879A77] shrink-0" />
                          <span>{inst.location}</span>
                        </div>
                      </div>
                    </td>
                  ))}
                  {comparedInstitutes.length < 3 && <td className="p-4 border-l border-slate-100" />}
                </tr>

                {/* Row 2: Rating & Reviews */}
                <tr>
                  <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Rating & Reviews</td>
                  {comparedInstitutes.map(inst => (
                    <td key={inst.id} className="p-4 border-l border-slate-100">
                      <div className="flex items-center gap-1 font-bold text-slate-900">
                        <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                        <span>{inst.rating} / 5.0</span>
                        <span className="text-slate-400 font-normal">({inst.reviewCount} reviews)</span>
                      </div>
                    </td>
                  ))}
                  {comparedInstitutes.length < 3 && <td className="p-4 border-l border-slate-100" />}
                </tr>

                {/* Row 3: Fees */}
                <tr>
                  <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Tuition Fee Range</td>
                  {comparedInstitutes.map(inst => (
                    <td key={inst.id} className="p-4 border-l border-slate-100 font-bold text-[#344238] text-sm">
                      {formatCurrency(inst.minFees)} - {formatCurrency(inst.maxFees)} / yr
                    </td>
                  ))}
                  {comparedInstitutes.length < 3 && <td className="p-4 border-l border-slate-100" />}
                </tr>

                {/* Row 4: Key Courses Offered */}
                <tr>
                  <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Key Courses Offered</td>
                  {comparedInstitutes.map(inst => (
                    <td key={inst.id} className="p-4 border-l border-slate-100">
                      <div className="flex flex-wrap gap-1">
                        {(inst.popularCourses || []).map((c, i) => (
                          <span key={i} className="px-2 py-0.5 text-[11px] bg-[#E8EDE4] text-[#263129] rounded-md font-medium">
                            {c}
                          </span>
                        ))}
                      </div>
                    </td>
                  ))}
                  {comparedInstitutes.length < 3 && <td className="p-4 border-l border-slate-100" />}
                </tr>

                {/* Row 5: Hostel & Accommodation */}
                <tr>
                  <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Hostel & Accommodation</td>
                  {comparedInstitutes.map(inst => (
                    <td key={inst.id} className="p-4 border-l border-slate-100 text-xs">
                      {inst.hostelDetailsNotAvailable ? (
                        <span className="text-slate-400 italic">Information not available</span>
                      ) : inst.hostelAvailable ? (
                        <div className="space-y-1">
                          <span className="text-emerald-700 font-bold flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            Available (~₹{inst.hostelFee?.toLocaleString('en-IN') || '25,000'}/yr)
                          </span>
                          <div className="text-[11px] text-slate-600 space-y-0.5">
                            <p>• Boys: {inst.boysHostelAvailable !== false ? 'Yes' : 'No'} | Girls: {inst.girlsHostelAvailable !== false ? 'Yes' : 'No'}</p>
                            {inst.foodMessDetails && <p>• Mess: {inst.foodMessDetails}</p>}
                            {inst.distanceFromCampus && <p>• Distance: {inst.distanceFromCampus}</p>}
                          </div>
                        </div>
                      ) : (
                        <span className="text-slate-400">Day scholar / No hostel</span>
                      )}
                    </td>
                  ))}
                  {comparedInstitutes.length < 3 && <td className="p-4 border-l border-slate-100" />}
                </tr>

                {/* Row 6: Facilities */}
                <tr>
                  <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Campus Facilities</td>
                  {comparedInstitutes.map(inst => (
                    <td key={inst.id} className="p-4 border-l border-slate-100">
                      <div className="flex flex-wrap gap-1">
                        {(inst.facilities || []).slice(0, 5).map((f, i) => (
                          <span key={i} className="px-1.5 py-0.5 text-[10px] bg-slate-100 text-slate-700 rounded border border-slate-200">
                            {f}
                          </span>
                        ))}
                      </div>
                    </td>
                  ))}
                  {comparedInstitutes.length < 3 && <td className="p-4 border-l border-slate-100" />}
                </tr>

                {/* Row 7: Placement Stats */}
                <tr>
                  <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Placement & Packages</td>
                  {comparedInstitutes.map(inst => (
                    <td key={inst.id} className="p-4 border-l border-slate-100 text-xs space-y-0.5">
                      <p className="font-bold text-emerald-700">{inst.placement?.placementRate ?? 0}% Placed</p>
                      <p className="text-slate-700 font-medium">Avg: {inst.placement?.avgPackage || 'N/A'}</p>
                      <p className="text-[11px] text-slate-500">Highest: {inst.placement?.highestPackage || 'N/A'}</p>
                      {inst.placement?.topRecruiters && inst.placement.topRecruiters.length > 0 && (
                        <p className="text-[10px] text-slate-400 line-clamp-1">
                          Recruiters: {inst.placement.topRecruiters.join(', ')}
                        </p>
                      )}
                    </td>
                  ))}
                  {comparedInstitutes.length < 3 && <td className="p-4 border-l border-slate-100" />}
                </tr>

                {/* Row 8: Admission & Exams */}
                <tr>
                  <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Admission & Entrance Exams</td>
                  {comparedInstitutes.map(inst => (
                    <td key={inst.id} className="p-4 border-l border-slate-100 text-xs space-y-1.5">
                      <div className="flex flex-wrap gap-1">
                        {(inst.entranceExams || []).map((e, i) => (
                          <span key={i} className="px-2 py-0.5 text-[10px] bg-[#344238] text-white rounded font-semibold">
                            {e}
                          </span>
                        ))}
                      </div>
                      <p className="text-[11px] text-slate-600 line-clamp-2">{inst.admissionProcess}</p>
                    </td>
                  ))}
                  {comparedInstitutes.length < 3 && <td className="p-4 border-l border-slate-100" />}
                </tr>

                {/* Row 8: Accreditation */}
                <tr>
                  <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Accreditation & Rank</td>
                  {comparedInstitutes.map(inst => (
                    <td key={inst.id} className="p-4 border-l border-slate-100 font-bold text-slate-800">
                      {inst.accreditation}
                    </td>
                  ))}
                  {comparedInstitutes.length < 3 && <td className="p-4 border-l border-slate-100" />}
                </tr>

              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Institute Selection Modal Picker */}
      {addDropdownOpen && (
        <div 
          onClick={() => setAddDropdownOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-fade-in cursor-pointer"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden flex flex-col max-h-[85vh] cursor-default"
          >
            <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
              <div>
                <h3 className="font-bold text-slate-900 text-sm sm:text-base">Select Institute to Compare</h3>
                <p className="text-[11px] text-slate-500 mt-0.5">Choose an institute to add to side-by-side comparison</p>
              </div>
              <button
                type="button"
                onClick={() => setAddDropdownOpen(false)}
                className="p-1.5 rounded-full hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 border-b border-slate-100 bg-white">
              <input
                type="text"
                value={pickerSearch}
                onChange={(e) => setPickerSearch(e.target.value)}
                placeholder="Search by institute name or district..."
                className="w-full px-3.5 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:border-[#879A77] focus:ring-1 focus:ring-[#879A77] text-slate-800"
                autoFocus
              />
            </div>

            <div className="p-2 overflow-y-auto space-y-1 flex-1 max-h-72">
              {availableToAdd.length > 0 ? (
                availableToAdd.map(inst => (
                  <button
                    key={inst.id}
                    type="button"
                    onClick={() => {
                      toggleCompareInstitute(inst.id);
                      setAddDropdownOpen(false);
                    }}
                    className="w-full text-left p-3 hover:bg-[#E8EDE4] rounded-2xl transition-colors flex items-center gap-3 border border-transparent hover:border-[#879A77]/30 group cursor-pointer"
                  >
                    <img
                      src={inst.logo}
                      alt={inst.name}
                      className="w-9 h-9 rounded-xl object-cover bg-slate-100 border border-slate-200 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-xs text-slate-900 group-hover:text-[#344238] truncate">{inst.name}</p>
                      <div className="flex items-center gap-2 mt-0.5 text-[10px] text-slate-500">
                        <span>{inst.district || 'Nagaland'}</span>
                        <span>•</span>
                        <span className="font-semibold text-slate-700">{inst.type}</span>
                      </div>
                    </div>
                    <Plus className="w-4 h-4 text-[#879A77] shrink-0" />
                  </button>
                ))
              ) : (
                <div className="p-6 text-center text-xs text-slate-500">
                  {pickerSearch ? 'No institutes matching your search.' : 'All available institutes are already selected.'}
                </div>
              )}
            </div>

            <div className="p-3 bg-slate-50 border-t border-slate-100 text-right">
              <button
                type="button"
                onClick={() => setAddDropdownOpen(false)}
                className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
