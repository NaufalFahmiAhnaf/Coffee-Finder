import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Scale, X, Trash2, ArrowRight } from "lucide-react";
import { getCafeImage } from "../utils/cafeHelpers";

export default function CompareFloatingBar({
  comparedShops = [],
  onOpenCompareModal,
  onRemoveShop,
  onClearAll,
}) {
  if (comparedShops.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.aside
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[95%] max-w-2xl bg-surface/95 backdrop-blur-md rounded-3xl p-3 sm:p-4 shadow-modal border border-primary/30 flex items-center justify-between gap-3"
        role="region"
        aria-label="Bilah perbandingan kedai kopi"
      >
        {/* Info & Thumbnail List */}
        <div className="flex items-center gap-3 overflow-x-auto py-1">
          <div className="hidden sm:flex flex-col">
            <span className="text-xs font-black uppercase tracking-wider text-primary flex items-center gap-1">
              <Scale className="w-3.5 h-3.5" aria-hidden="true" />
              Bandingkan
            </span>
            <span className="text-xs font-bold text-textMain">
              {comparedShops.length} dari maks. 3 dipilih
            </span>
          </div>

          <div className="flex items-center gap-2">
            {comparedShops.map((shop, idx) => (
              <div
                key={shop.id}
                className="relative group bg-surface-subtle p-1 pr-2.5 rounded-2xl border border-border-default flex items-center gap-2 shrink-0 shadow-sm"
              >
                <img
                  src={getCafeImage(shop, idx)}
                  alt=""
                  className="w-9 h-9 rounded-xl object-cover"
                />
                <span className="text-xs font-bold text-textMain max-w-[90px] truncate">
                  {shop.name}
                </span>
                <button
                  type="button"
                  onClick={() => onRemoveShop(shop.id)}
                  className="w-5 h-5 bg-gray-200 hover:bg-rose-500 hover:text-white rounded-full flex items-center justify-center text-textMuted transition-colors ml-1"
                  aria-label={`Hapus ${shop.name} dari perbandingan`}
                >
                  <X className="w-3 h-3" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onClearAll}
            className="p-2.5 text-textMuted hover:text-error hover:bg-rose-50 rounded-2xl transition-colors min-h-touch min-w-touch flex items-center justify-center"
            title="Bersihkan semua perbandingan"
            aria-label="Bersihkan semua pilihan perbandingan"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenCompareModal}
            disabled={comparedShops.length < 2}
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover disabled:bg-gray-300 text-white px-4 py-2.5 rounded-2xl font-bold text-xs transition-all shadow-md disabled:cursor-not-allowed min-h-touch"
            aria-label="Buka tabel perbandingan sekarang"
          >
            <span>Bandingkan Sekarang</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </motion.aside>
    </AnimatePresence>
  );
}
