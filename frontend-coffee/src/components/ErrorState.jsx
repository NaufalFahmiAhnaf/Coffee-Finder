import React from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function ErrorState({ message, onRetry }) {
  return (
    <div 
      className="text-center py-16 px-6 bg-rose-50/50 rounded-3xl border border-rose-200 shadow-card max-w-xl mx-auto my-8"
      role="alert"
    >
      <div className="w-16 h-16 bg-rose-100 text-error rounded-2xl flex items-center justify-center mx-auto mb-4 border border-rose-200">
        <AlertTriangle className="w-8 h-8" aria-hidden="true" />
      </div>
      <h3 className="text-xl font-black text-textMain mb-2">
        Gagal Memuat Data Kedai Kopi
      </h3>
      <p className="text-textMuted text-sm mb-6 max-w-md mx-auto leading-relaxed">
        {message || "Terjadi kendala saat menghubungi server data kedai kopi. Silakan periksa koneksi backend atau coba muat ulang."}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          type="button"
          className="inline-flex items-center gap-2 bg-textMain hover:bg-black text-white px-5 py-3 rounded-xl font-bold text-sm transition-all shadow-md min-h-touch"
        >
          <RefreshCw className="w-4 h-4" aria-hidden="true" />
          Coba Lagi (Retry)
        </button>
      )}
    </div>
  );
}
