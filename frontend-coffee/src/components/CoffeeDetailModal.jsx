import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Star,
  MapPin,
  Navigation,
  ExternalLink,
  Plus,
  Check,
  Coffee,
  Clock,
  DollarSign,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { getCafeImage } from "../utils/cafeHelpers";

export default function CoffeeDetailModal({
  shop,
  onClose,
  isCompared = false,
  onToggleCompare,
  onOpenMaps,
}) {
  // Tutup modal ketika tombol Escape ditekan
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!shop) return null;

  const imageUrl = getCafeImage(shop, 0);
  const priceDisplay = Number(shop.price || 25000).toLocaleString("id-ID");

  const allFacilities = [
    { key: "wifi", label: "Wi-Fi Berkecepatan Tinggi", desc: "Cocok untuk browsing dan video call" },
    { key: "sockets", label: "Stopkontak / Colokan Listrik", desc: "Mudah mengisi daya laptop & gadget" },
    { key: "ac", label: "Ruangan Ber-AC (Indoor)", desc: "Sejuk dan nyaman untuk konsentrasi" },
    { key: "outdoor", label: "Area Terbuka (Outdoor)", desc: "Sirkulasi udara segar untuk bersantai" },
    { key: "smoking_room", label: "Smoking Room Khusus", desc: "Area merokok terpisah dan terjaga" },
  ];

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-detail-title"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-surface w-full max-w-2xl rounded-3xl shadow-modal border border-border-default overflow-hidden my-auto flex flex-col max-h-[90vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Gambar & Tombol Tutup */}
          <div className="relative h-64 sm:h-72 w-full bg-gray-100 shrink-0">
            <img
              src={imageUrl}
              alt={`Foto suasana ${shop.name}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Tombol Tutup */}
            <button
              onClick={onClose}
              type="button"
              className="absolute top-4 right-4 w-11 h-11 bg-black/50 hover:bg-black/80 text-white rounded-full flex items-center justify-center backdrop-blur-md transition-colors min-h-touch min-w-touch"
              aria-label="Tutup jendela detail"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            {/* Chip Rating & Jarak di atas gambar */}
            <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
              <div>
                <span className="inline-block bg-primary text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-lg mb-2 shadow-sm">
                  Verified Cafe
                </span>
                <h2 id="modal-detail-title" className="text-2xl sm:text-3xl font-black text-white leading-tight">
                  {shop.name}
                </h2>
                <p className="text-white/80 text-xs sm:text-sm flex items-center gap-1.5 mt-1">
                  <MapPin className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  <span>{shop.address || "Surabaya, Jawa Timur"}</span>
                </p>
              </div>

              <div className="bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-2xl flex items-center gap-2 shadow-lg shrink-0">
                <Star className="w-5 h-5 fill-amber-500 text-amber-500" aria-hidden="true" />
                <div>
                  <div className="font-black text-base text-textMain leading-none">
                    {shop.rating ? Number(shop.rating).toFixed(1) : "4.5"}
                  </div>
                  <div className="text-[10px] text-textMuted font-medium">dari 5.0</div>
                </div>
              </div>
            </div>
          </div>

          {/* Konten Scrollable */}
          <div className="p-6 overflow-y-auto space-y-6">
            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="bg-surface-subtle p-3.5 rounded-2xl border border-border-default">
                <div className="text-xs font-semibold text-textMuted mb-1 flex items-center gap-1">
                  <DollarSign className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  Kisaran Budget
                </div>
                <div className="text-base font-black text-primary">
                  Rp {priceDisplay}
                  <span className="text-xs text-textMuted font-normal"> /org</span>
                </div>
              </div>

              <div className="bg-surface-subtle p-3.5 rounded-2xl border border-border-default">
                <div className="text-xs font-semibold text-textMuted mb-1 flex items-center gap-1">
                  <Navigation className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  Jarak dari Anda
                </div>
                <div className="text-base font-black text-textMain">
                  {typeof shop.distance === "number" ? `${shop.distance.toFixed(1)} km` : "Terhitung GPS"}
                </div>
              </div>

              <div className="bg-surface-subtle p-3.5 rounded-2xl border border-border-default col-span-2 sm:col-span-1">
                <div className="text-xs font-semibold text-textMuted mb-1 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  Jam Operasional
                </div>
                <div className="text-base font-bold text-success">
                  Buka Setiap Hari
                </div>
              </div>
            </div>

            {/* Deskripsi Tempat */}
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-textMuted mb-2">
                Tentang Tempat Ini
              </h3>
              <p className="text-sm text-textMain leading-relaxed">
                {shop.description ||
                  `${shop.name} menyediakan atmosfer yang hangat dan tenang. Tempat ini sangat ideal untuk mahasiswa dan pekerja jarak jauh (WFC) yang membutuhkan koneksi internet stabil serta suasana kondusif untuk menyelesaikan tugas atau rapat santai.`}
              </p>
            </div>

            {/* Fasilitas Terperinci */}
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-textMuted mb-3">
                Ketersediaan Fasilitas
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {allFacilities.map((fac) => {
                  const isAvailable = Boolean(shop.facilities && shop.facilities[fac.key]);
                  return (
                    <div
                      key={fac.key}
                      className={`p-3 rounded-2xl border flex items-start gap-3 transition-colors ${
                        isAvailable
                          ? "bg-primary-light/40 border-primary-border/70"
                          : "bg-gray-50/60 border-gray-200 opacity-60"
                      }`}
                    >
                      <div
                        className={`p-2 rounded-xl shrink-0 ${
                          isAvailable
                            ? "bg-primary text-white"
                            : "bg-gray-200 text-gray-500"
                        }`}
                      >
                        {isAvailable ? (
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <XCircle className="w-4 h-4" aria-hidden="true" />
                        )}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-textMain">
                          {fac.label}
                        </div>
                        <div className="text-[11px] text-textMuted">
                          {isAvailable ? fac.desc : "Tidak terdata / Belum tersedia"}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Rekomendasi Suasana Kunjungan */}
            <div className="bg-surface-subtle p-4 rounded-2xl border border-border-default">
              <h3 className="text-xs font-black uppercase tracking-wider text-primary mb-2 flex items-center gap-1.5">
                <Coffee className="w-4 h-4" aria-hidden="true" />
                Rekomendasi Aktivitas Terbaik
              </h3>
              <div className="flex flex-wrap gap-2 text-xs font-semibold">
                <span className="bg-white px-3 py-1.5 rounded-xl border border-border-default text-textMain">
                  💻 Work From Cafe (WFC)
                </span>
                <span className="bg-white px-3 py-1.5 rounded-xl border border-border-default text-textMain">
                  📚 Mengerjakan Tugas / Belajar
                </span>
                <span className="bg-white px-3 py-1.5 rounded-xl border border-border-default text-textMain">
                  👥 Pertemuan Tim / Santai
                </span>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-4 sm:p-6 bg-surface-subtle border-t border-border-default flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onToggleCompare(shop)}
              className={`w-full sm:w-auto px-5 py-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 transition-all min-h-touch ${
                isCompared
                  ? "bg-primary text-white shadow-md"
                  : "bg-surface hover:bg-primary-light text-primary border border-primary/50"
              }`}
              aria-pressed={isCompared}
            >
              {isCompared ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Sedang Dibandingkan</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Tambahkan ke Perbandingan</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onOpenMaps(shop.latitude, shop.longitude)}
              className="w-full sm:flex-1 bg-textMain hover:bg-black text-white px-6 py-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-md min-h-touch"
            >
              <ExternalLink className="w-4 h-4 text-primary" aria-hidden="true" />
              <span>Buka Petunjuk Arah di Google Maps</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
