import React from "react";
import { SearchX, RotateCcw } from "lucide-react";

export default function EmptyState({ onReset }) {
  return (
    <div 
      className="text-center py-16 px-6 bg-surface rounded-3xl border border-border-default shadow-card max-w-xl mx-auto my-8"
      role="status"
      aria-live="polite"
    >
      <div className="w-16 h-16 bg-primary-light text-primary rounded-2xl flex items-center justify-center mx-auto mb-4 border border-primary-border">
        <SearchX className="w-8 h-8" aria-hidden="true" />
      </div>
      <h3 className="text-xl font-black text-textMain mb-2">
        Tidak Ada Kedai Kopi yang Cocok
      </h3>
      <p className="text-textMuted text-sm mb-6 max-w-md mx-auto leading-relaxed">
        Kami tidak menemukan kedai kopi dengan kriteria filter saat ini. Coba ubah rentang budget, fasilitas, atau kata kunci pencarian Anda.
      </p>
      {onReset && (
        <button
          onClick={onReset}
          type="button"
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-5 py-3 rounded-xl font-bold text-sm transition-all shadow-md min-h-touch"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          Reset Semua Filter
        </button>
      )}
    </div>
  );
}
