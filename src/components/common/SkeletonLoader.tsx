import React from "react";

export const VocabularyCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl border border-warmborder p-5 shadow-warm shimmer-mask flex flex-col justify-between h-[240px]">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-cream-200" />
          <div className="w-16 h-6 rounded-full bg-cream-200" />
        </div>
        <div className="space-y-3">
          <div className="h-5 bg-cream-200 rounded w-3/4" />
          <div className="h-4 bg-cream-200 rounded w-1/2" />
        </div>
      </div>
      <div className="pt-4 border-t border-warmborder/60 flex items-center justify-between">
        <div className="w-24 h-9 bg-cream-200 rounded-xl" />
        <div className="w-10 h-10 bg-cream-200 rounded-xl" />
      </div>
    </div>
  );
};
