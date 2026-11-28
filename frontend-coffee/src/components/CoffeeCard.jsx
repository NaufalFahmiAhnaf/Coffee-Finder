import React from "react";
import { motion } from "framer-motion";
import {
  Star,
  MapPin,
  Navigation,
  ExternalLink,
  Info,
  Check,
  Plus,
} from "lucide-react";
import {
  defaultCafeImages,
  getCafeImage,
  facilityIcons,
  facilityLabels,
} from "../utils/cafeHelpers";

export default function CoffeeCard({
  shop,
  idx = 0,
  isSelected = false,
  isCompared = false,
  onSelect,
  onOpenDetail,
  onToggleCompare,
  onOpenMaps,
}) {
  const imageUrl = getCafeImage(shop, idx);

  return (
    <motion.article
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(idx * 0.04, 0.4), duration: 0.3 }}
      className={`bg-surface rounded-3xl overflow-hidden border transition-all duration-300 flex flex-col group relative ${
        isSelected
          ? "border-primary ring-4 ring-primary/20 shadow-card-hover -translate-y-1.5"
          : "border-border-default hover:border-primary/40 hover:shadow-card-hover hover:-translate-y-1 shadow-card"
      }`}
      onClick={() => onSelect && onSelect(shop)}
    >
      {/* Gambar Kafe & Rating Badge */}
      <div className="h-48 overflow-hidden relative bg-gray-100">
        <img
          src={imageUrl}
          alt={`Foto suasana kedai kopi ${shop.name}`}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = defaultCafeImages[idx % defaultCafeImages.length];
          }}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Rating Badge */}
        <div 
          className="absolute top-3 right-3 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-sm border border-black/5"
          aria-label={`Rating ${shop.rating || 4.5} dari 5 bintang`}
        >
          <Star className="w-4 h-4 fill-amber-500 text-amber-500" aria-hidden="true" />
          <span className="font-bold text-sm text-textMain">
            {shop.rating ? Number(shop.rating).toFixed(1) : "4.5"}
          </span>
        </div>

        {/* Tombol Compare Cepat di Sudut Kiri Atas */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleCompare(shop);
          }}
          className={`absolute top-3 left-3 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md min-h-touch ${
            isCompared
              ? "bg-primary text-white ring-2 ring-white"
              : "bg-surface/90 hover:bg-surface text-textMain backdrop-blur-md hover:text-primary"
          }`}
          aria-pressed={isCompared}
          aria-label={`${isCompared ? "Hapus dari perbandingan" : "Tambahkan ke perbandingan"}: ${shop.name}`}
        >
          {isCompared ? (
            <>
              <Check className="w-4 h-4" aria-hidden="true" />
              <span>Dibandingkan</span>
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Bandingkan</span>
            </>
          )}
        </button>
      </div>

      {/* Konten Kartu */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Nama Kedai & Alamat */}
        <h3 className="text-lg font-black text-textMain mb-1 leading-snug line-clamp-1 group-hover:text-primary transition-colors">
          {shop.name}
        </h3>
        <p className="text-xs font-medium text-textMuted flex items-center gap-1.5 mb-3 line-clamp-1">
          <MapPin className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
          <span>{shop.address || "Surabaya, Jawa Timur"}</span>
        </p>

        {/* Badge Harga & Jarak */}
        <div className="flex items-center gap-2.5 mb-4">
          <span 
            className="bg-primary-light text-primary px-3 py-1.5 rounded-xl text-xs font-black border border-primary-border"
            title="Kisaran budget per orang"
          >
            Rp {Number(shop.price || 25000).toLocaleString("id-ID")}
          </span>
          {typeof shop.distance === "number" && (
            <span 
              className="flex items-center gap-1 text-xs font-bold text-textMuted bg-surface-subtle px-2.5 py-1.5 rounded-xl border border-border-default"
              title="Estimasi jarak dari lokasi Anda"
            >
              <Navigation className="w-3 h-3 text-primary shrink-0" aria-hidden="true" />
              <span>{shop.distance.toFixed(1)} km</span>
            </span>
          )}
        </div>

        {/* Fasilitas Tersedia */}
        <div className="flex flex-wrap gap-1.5 mb-5" aria-label="Fasilitas kedai kopi">
          {shop.facilities &&
            Object.entries(shop.facilities).map(([key, value]) => {
              if (value && facilityIcons[key]) {
                return (
                  <span
                    key={key}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-textMuted px-2.5 py-1 bg-surface-subtle rounded-lg border border-border-default"
                    title={facilityLabels[key] || key}
                  >
                    {facilityIcons[key]}
                    <span className="capitalize text-[11px]">
                      {key === "smoking_room" ? "Smoking" : key}
                    </span>
                  </span>
                );
              }
              return null;
            })}
        </div>

        {/* Aksi Bawah: Detail & Rute Google Maps */}
        <div className="mt-auto pt-3 border-t border-border-default/60 flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetail(shop);
            }}
            className="flex-1 inline-flex items-center justify-center gap-1.5 bg-surface hover:bg-primary-light text-primary border border-primary/40 hover:border-primary px-3 py-2.5 rounded-xl text-xs font-bold transition-all min-h-touch"
            aria-label={`Lihat detail lengkap ${shop.name}`}
          >
            <Info className="w-4 h-4" aria-hidden="true" />
            <span>Lihat Detail</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenMaps(shop.latitude, shop.longitude);
            }}
            className="inline-flex items-center justify-center gap-1.5 bg-textMain hover:bg-black text-white px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm min-h-touch"
            title="Buka rute di Google Maps"
            aria-label={`Buka petunjuk arah Google Maps untuk ${shop.name}`}
          >
            <ExternalLink className="w-4 h-4 text-primary" aria-hidden="true" />
            <span className="hidden sm:inline">Rute</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
