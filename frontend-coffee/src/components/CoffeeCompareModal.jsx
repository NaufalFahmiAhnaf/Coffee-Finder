import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Star,
  MapPin,
  CheckCircle2,
  XCircle,
  ExternalLink,
  Trash2,
  Scale,
} from "lucide-react";
import { getCafeImage } from "../utils/cafeHelpers";

export default function CoffeeCompareModal({
  comparedShops = [],
  onClose,
  onRemoveShop,
  onClearAll,
  onOpenMaps,
}) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (comparedShops.length === 0) return null;

  const facilityRows = [
    { key: "wifi", label: "Wi-Fi Cepat" },
    { key: "sockets", label: "Stopkontak / Colokan" },
    { key: "ac", label: "Ruangan Ber-AC" },
    { key: "outdoor", label: "Area Terbuka (Outdoor)" },
    { key: "smoking_room", label: "Smoking Room" },
  ];

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-sm overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="compare-modal-title"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-surface w-full max-w-4xl rounded-3xl shadow-modal border border-border-default overflow-hidden my-auto flex flex-col max-h-[92vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Modal */}
          <div className="p-5 sm:p-6 bg-surface-subtle border-b border-border-default flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-primary-light text-primary flex items-center justify-center border border-primary-border">
                <Scale className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 id="compare-modal-title" className="text-xl font-black text-textMain">
                  Perbandingan Kedai Kopi
                </h2>
                <p className="text-xs text-textMuted">
                  Membandingkan {comparedShops.length} kedai berdampingan untuk membantu keputusan Anda
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClearAll}
                className="px-3 py-2 text-xs font-bold text-error hover:bg-rose-50 rounded-xl transition-colors min-h-touch flex items-center gap-1.5"
                title="Hapus semua"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">Reset Semua</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="w-10 h-10 bg-surface hover:bg-gray-200 text-textMain rounded-full flex items-center justify-center border border-border-default transition-colors min-h-touch min-w-touch"
                aria-label="Tutup perbandingan"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Konten Tabel Perbandingan (Scrollable Horizontal jika sempit) */}
          <div className="p-4 sm:p-6 overflow-y-auto">
            <div className="overflow-x-auto pb-4">
              <table className="w-full min-w-[550px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border-default">
                    <th className="p-3 w-1/4 text-xs font-black uppercase tracking-wider text-textMuted">
                      Informasi Utama
                    </th>
                    {comparedShops.map((shop, idx) => (
                      <th key={shop.id} className="p-3 w-1/4 align-top">
                        <div className="relative rounded-2xl overflow-hidden bg-gray-100 h-32 mb-3 shadow-sm border border-border-default">
                          <img
                            src={getCafeImage(shop, idx)}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => onRemoveShop(shop.id)}
                            className="absolute top-2 right-2 w-7 h-7 bg-black/60 hover:bg-rose-600 text-white rounded-full flex items-center justify-center transition-colors"
                            aria-label={`Hapus ${shop.name}`}
                          >
                            <X className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                        <div className="font-black text-textMain text-base line-clamp-1">
                          {shop.name}
                        </div>
                        <div className="text-xs text-textMuted flex items-center gap-1 mt-0.5 line-clamp-1">
                          <MapPin className="w-3 h-3 text-primary shrink-0" aria-hidden="true" />
                          {shop.address || "Surabaya"}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-border-default">
                  {/* Rating */}
                  <tr>
                    <td className="p-3.5 font-bold text-textMuted text-xs">Rating Ulasan</td>
                    {comparedShops.map((shop) => (
                      <td key={shop.id} className="p-3.5 font-black text-textMain">
                        <div className="inline-flex items-center gap-1.5 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                          <Star className="w-4 h-4 fill-amber-500 text-amber-500" aria-hidden="true" />
                          <span>{shop.rating ? Number(shop.rating).toFixed(1) : "4.5"} / 5.0</span>
                        </div>
                      </td>
                    ))}
                  </tr>

                  {/* Kisaran Budget */}
                  <tr>
                    <td className="p-3.5 font-bold text-textMuted text-xs">Kisaran Budget / Orang</td>
                    {comparedShops.map((shop) => (
                      <td key={shop.id} className="p-3.5 font-black text-primary text-base">
                        Rp {Number(shop.price || 25000).toLocaleString("id-ID")}
                      </td>
                    ))}
                  </tr>

                  {/* Estimasi Jarak */}
                  <tr>
                    <td className="p-3.5 font-bold text-textMuted text-xs">Jarak dari Anda</td>
                    {comparedShops.map((shop) => (
                      <td key={shop.id} className="p-3.5 font-bold text-textMain">
                        {typeof shop.distance === "number" ? `${shop.distance.toFixed(1)} km` : "Terhitung GPS"}
                      </td>
                    ))}
                  </tr>

                  {/* Fasilitas Rows */}
                  {facilityRows.map((fac) => (
                    <tr key={fac.key}>
                      <td className="p-3.5 font-bold text-textMuted text-xs">{fac.label}</td>
                      {comparedShops.map((shop) => {
                        const hasFac = Boolean(shop.facilities && shop.facilities[fac.key]);
                        return (
                          <td key={shop.id} className="p-3.5">
                            {hasFac ? (
                              <div className="inline-flex items-center gap-1.5 text-success font-bold text-xs bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                                <span>Tersedia</span>
                              </div>
                            ) : (
                              <div className="inline-flex items-center gap-1.5 text-gray-400 font-semibold text-xs bg-gray-50 px-2.5 py-1 rounded-lg border border-gray-200">
                                <XCircle className="w-4 h-4" aria-hidden="true" />
                                <span>Tidak Terdata</span>
                              </div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}

                  {/* Rekomendasi Suasana */}
                  <tr>
                    <td className="p-3.5 font-bold text-textMuted text-xs">Kesesuaian Suasana</td>
                    {comparedShops.map((shop) => (
                      <td key={shop.id} className="p-3.5 text-xs text-textMain">
                        <span className="font-semibold text-primary block mb-0.5">
                          {shop.price <= 25000 ? "Hemat & Santai" : "Produktif & WFC"}
                        </span>
                        <span className="text-[11px] text-textMuted">
                          {shop.facilities?.sockets ? "Sangat cocok untuk kerja laptop" : "Ideal untuk kumpul santai"}
                        </span>
                      </td>
                    ))}
                  </tr>

                  {/* Aksi Navigasi */}
                  <tr>
                    <td className="p-3.5 font-bold text-textMuted text-xs">Aksi Penentu</td>
                    {comparedShops.map((shop) => (
                      <td key={shop.id} className="p-3.5">
                        <button
                          type="button"
                          onClick={() => onOpenMaps(shop.latitude, shop.longitude)}
                          className="w-full inline-flex items-center justify-center gap-1.5 bg-textMain hover:bg-black text-white px-3 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm min-h-touch"
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                          <span>Pilih & Rute</span>
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
