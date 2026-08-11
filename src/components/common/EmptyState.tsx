import React from 'react';
import { SearchX, FilterX, BookmarkX, Layers, ArrowLeft } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  actionText?: string;
  onAction?: () => void;
  iconType?: 'search' | 'bookmark' | 'filter' | 'compare';
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionText,
  onAction,
  iconType = 'search'
}) => {
  const getIcon = () => {
    switch (iconType) {
      case 'bookmark':
        return <BookmarkX className="w-10 h-10 text-slate-400 stroke-[1.5]" />;
      case 'filter':
        return <FilterX className="w-10 h-10 text-slate-400 stroke-[1.5]" />;
      case 'compare':
        return <Layers className="w-10 h-10 text-slate-400 stroke-[1.5]" />;
      default:
        return <SearchX className="w-10 h-10 text-slate-400 stroke-[1.5]" />;
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-12 text-center my-6 max-w-lg mx-auto shadow-xs">
      <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-4 border border-slate-200">
        {getIcon()}
      </div>
      <h3 className="text-lg font-bold text-slate-900 font-sans">{title}</h3>
      <p className="text-xs text-slate-500 mt-2 leading-relaxed max-w-sm mx-auto">
        {description}
      </p>
      {actionText && onAction && (
        <button
          onClick={onAction}
          className="mt-6 px-5 py-2.5 bg-[#879A77] hover:bg-[#344238] active:bg-[#263129] text-white font-semibold text-xs rounded-xl shadow-xs transition-all inline-flex items-center gap-2"
        >
          {actionText}
        </button>
      )}
    </div>
  );
};
