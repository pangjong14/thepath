import React from 'react';
import { useApp } from '../../context/AppContext';
import { Scale, X, ArrowRight } from 'lucide-react';

export const CompareFloatingBar: React.FC = () => {
  const { compareIds, institutes, navigateTo, toggleCompareInstitute, clearCompare } = useApp();

  if (compareIds.length === 0) return null;

  const comparedInstitutes = institutes.filter(inst => compareIds.includes(inst.id));

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-2xl bg-slate-900/95 text-white backdrop-blur-md rounded-2xl p-3 sm:p-4 shadow-2xl border border-slate-700/80 animate-in slide-in-from-bottom duration-200">
      <div className="flex items-center justify-between gap-3">
        
        {/* Left Info & Items */}
        <div className="flex items-center gap-3 overflow-x-auto py-0.5 no-scrollbar">
          <div className="flex items-center gap-2 pr-2 border-r border-slate-700 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-[#879A77] flex items-center justify-center font-bold text-white">
              <Scale className="w-4 h-4" />
            </div>
            <div className="hidden sm:block">
              <p className="text-xs font-bold text-white">Comparing</p>
              <p className="text-[10px] text-slate-400">{compareIds.length} of 3 selected</p>
            </div>
          </div>

          {/* Thumbnails */}
          <div className="flex items-center gap-2 shrink-0">
            {comparedInstitutes.map(inst => (
              <div
                key={inst.id}
                className="relative group bg-slate-800 rounded-xl p-1.5 border border-slate-700 flex items-center gap-2 pr-2 max-w-[160px]"
              >
                <img
                  src={inst.logo}
                  alt={inst.name}
                  className="w-7 h-7 rounded-lg object-cover bg-white"
                />
                <span className="text-xs font-medium truncate text-slate-200 max-w-[90px]">
                  {inst.shortName || inst.name}
                </span>
                <button
                  onClick={() => toggleCompareInstitute(inst.id)}
                  className="p-1 hover:bg-slate-700 rounded-md text-slate-400 hover:text-white transition-colors"
                  title="Remove"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
            {compareIds.length < 3 && (
              <div className="border border-dashed border-slate-700 rounded-xl px-3 py-1 text-[11px] text-slate-500 font-medium shrink-0">
                + Add up to {3 - compareIds.length} more
              </div>
            )}
          </div>
        </div>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={clearCompare}
            className="p-2 text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
            title="Clear all comparison items"
          >
            Clear
          </button>
          <button
            onClick={() => navigateTo('/compare')}
            className="px-4 py-2 bg-[#879A77] hover:bg-[#344238] text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center gap-1.5"
          >
            <span>Compare Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
