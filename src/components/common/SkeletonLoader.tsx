import React from 'react';

export const SkeletonCard: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-4 animate-pulse">
      <div className="h-44 bg-slate-200 rounded-xl w-full" />
      <div className="space-y-2">
        <div className="h-4 bg-slate-200 rounded-md w-3/4" />
        <div className="h-3 bg-slate-200 rounded-md w-1/2" />
      </div>
      <div className="h-10 bg-slate-100 rounded-xl w-full" />
      <div className="flex gap-2 pt-2">
        <div className="h-8 bg-slate-200 rounded-xl w-1/3" />
        <div className="h-8 bg-slate-200 rounded-xl w-2/3" />
      </div>
    </div>
  );
};

export const SkeletonGrid: React.FC<{ count?: number }> = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
};
