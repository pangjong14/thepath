import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { InstituteCard } from '../components/common/InstituteCard';
import { EmptyState } from '../components/common/EmptyState';
import { Bookmark, ArrowRight, Trash2, Scale, Building2, AlertCircle } from 'lucide-react';

export const SavedPage: React.FC = () => {
  const { savedIds, institutes, navigateTo, toggleCompareInstitute, clearSaved } = useApp();
  const [confirmingClear, setConfirmingClear] = useState(false);

  const savedInstitutes = institutes.filter(inst => savedIds.includes(inst.id));

  const handleClearAll = () => {
    clearSaved();
    setConfirmingClear(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 min-h-screen bg-[#F7F5EF]">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D9DED5] pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-[#E8EDE4] text-[#344238] mb-2">
            <Bookmark className="w-3.5 h-3.5 fill-[#879A77] text-[#879A77]" />
            Personal Shortlist
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#263129] font-sans flex items-center gap-2">
            Saved Institutes ({savedInstitutes.length})
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Access your bookmarked training institutes and coaching centers anytime. Saved locally in your browser.
          </p>
        </div>

        {savedInstitutes.length > 0 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                savedInstitutes.slice(0, 3).forEach(inst => toggleCompareInstitute(inst.id));
                navigateTo('/compare');
              }}
              className="px-4 py-2.5 text-xs font-bold text-white bg-[#344238] hover:bg-[#879A77] rounded-xl shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Scale className="w-4 h-4" />
              <span>Compare Shortlist Side-by-Side</span>
            </button>

            {confirmingClear ? (
              <div className="flex items-center gap-1.5 bg-red-50 p-1 rounded-xl border border-red-200 animate-fade-in">
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="px-3 py-1.5 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Yes, Clear All</span>
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingClear(false)}
                  className="px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-white rounded-lg transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmingClear(true)}
                className="px-3 py-2.5 text-xs font-bold text-red-600 hover:bg-red-50 hover:text-red-700 border border-red-200 rounded-xl transition-colors flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All</span>
              </button>
            )}
          </div>
        )}
      </div>

      {savedInstitutes.length === 0 ? (
        <EmptyState
          title="No saved institutes yet"
          description="Click the bookmark icon on any institute card while exploring to save training centers for future comparison."
          actionText="Explore Nagaland Institutes"
          onAction={() => navigateTo('/institutes')}
          iconType="bookmark"
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedInstitutes.map(inst => (
            <InstituteCard key={inst.id} institute={inst} />
          ))}
        </div>
      )}

    </div>
  );
};
