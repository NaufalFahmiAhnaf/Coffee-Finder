import React, { useState } from "react";
import {
  Search,
  SlidersHorizontal,
  RotateCcw,
  Wifi,
  Wind,
  Zap,
  Cigarette,
  X,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

export default function FilterBar({
  filters,
  totalResults = 0,
  onFilterChange,
  onResetFilters,
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  const facilityOptions = [
    { key: "wifi", label: "Wi-Fi", icon: <Wifi className="w-3.5 h-3.5" aria-hidden="true" /> },
    { key: "sockets", label: "Colokan", icon: <Zap className="w-3.5 h-3.5" aria-hidden="true" /> },
    { key: "ac", label: "AC", icon: <Wind className="w-3.5 h-3.5" aria-hidden="true" /> },
    { key: "outdoor", label: "Outdoor", icon: <Wind className="w-3.5 h-3.5" aria-hidden="true" /> },
    { key: "smoking_room", label: "Smoking", icon: <Cigarette className="w-3.5 h-3.5" aria-hidden="true" /> },
  ];

  const sortOptions = [
    { value: "nearest", label: "📍 Jarak Terdekat" },
    { value: "rating", label: "⭐ Rating Tertinggi" },
    { value: "price_asc", label: "💵 Harga Termurah" },
    { value: "price_desc", label: "💎 Harga Termahal" },
  ];

  const vibeOptions = [
    { key: "bekerja", label: "💻 Bekerja (WFC)" },
    { key: "belajar", label: "📚 Belajar" },
    { key: "bersantai", label: "☕ Bersantai" },
    { key: "berkumpul", label: "👥 Berkumpul" },
  ];

  const hasActiveFilters = Boolean(
    filters.q ||
      filters.vibe ||
      (filters.max_price && Number(filters.max_price) > 0) ||
      filters.facilities.length > 0 ||
      (filters.sort_by && filters.sort_by !== "nearest")
  );

  const toggleFacility = (facilityKey) => {
    const isSelected = filters.facilities.includes(facilityKey);
    const updated = isSelected
      ? filters.facilities.filter((f) => f !== facilityKey)
      : [...filters.facilities, facilityKey];
    onFilterChange("facilities", updated);
  };

  return (
    <section 
      className="bg-surface rounded-3xl border border-border-default shadow-card p-4 sm:p-6 mb-8 space-y-4"
      aria-label="Filter dan pencarian kedai kopi"
    >
      {/* Baris Atas: Search Nama/Wilayah & Pengurutan & Tombol Expand Mobile */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
        {/* Input Pencarian Nama atau Wilayah */}
        <div className="relative flex-1">
          <label htmlFor="search-input" className="sr-only">
            Cari nama kedai atau wilayah
          </label>
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-textMuted">
            <Search className="w-4 h-4" aria-hidden="true" />
          </div>
          <input
            id="search-input"
            type="text"
            value={filters.q || ""}
            onChange={(e) => onFilterChange("q", e.target.value)}
            placeholder="Cari nama kedai atau wilayah (contoh: Ketintang, Jemursari)..."
            className="w-full pl-10 pr-4 py-3 bg-surface-subtle border border-border-default rounded-2xl text-sm text-textMain placeholder:text-textMuted/70 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-medium min-h-touch"
          />
          {filters.q && (
            <button
              type="button"
              onClick={() => onFilterChange("q", "")}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-textMuted hover:text-textMain"
              aria-label="Hapus kata kunci pencarian"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Dropdown Sorting */}
        <div className="flex items-center gap-2">
          <label htmlFor="sort-dropdown" className="sr-only">
            Urutkan berdasarkan
          </label>
          <select
            id="sort-dropdown"
            value={filters.sort_by || "nearest"}
            onChange={(e) => onFilterChange("sort_by", e.target.value)}
            className="w-full md:w-auto bg-surface-subtle border border-border-default rounded-2xl px-4 py-3 text-xs sm:text-sm font-bold text-textMain focus:outline-none focus:border-primary cursor-pointer min-h-touch"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          {/* Toggle Filter Tambahan (Mobile & Tablet) */}
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="md:hidden flex items-center justify-center gap-1.5 px-4 py-3 bg-surface-subtle border border-border-default rounded-2xl text-xs font-bold text-textMain min-h-touch shrink-0"
            aria-expanded={isExpanded}
            aria-label="Tampilkan filter lanjutan"
          >
            <SlidersHorizontal className="w-4 h-4 text-primary" aria-hidden="true" />
            <span>Filter</span>
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Baris Filter Fasilitas & Budget (Visible di Desktop atau saat Expanded di Mobile) */}
      <div className={`space-y-4 pt-2 border-t border-border-default/60 ${isExpanded ? "block" : "hidden md:block"}`}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Fasilitas Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-black uppercase tracking-wider text-textMuted mr-1 flex items-center gap-1">
              <SlidersHorizontal className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              Fasilitas:
            </span>
            {facilityOptions.map((fac) => {
              const active = filters.facilities.includes(fac.key);
              return (
                <button
                  key={fac.key}
                  type="button"
                  onClick={() => toggleFacility(fac.key)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all min-h-touch ${
                    active
                      ? "bg-primary text-white shadow-sm ring-2 ring-primary/20"
                      : "bg-surface-subtle text-textMuted border border-border-default hover:border-primary/40 hover:text-textMain"
                  }`}
                  aria-pressed={active}
                >
                  {fac.icon}
                  <span>{fac.label}</span>
                </button>
              );
            })}
          </div>

          {/* Input Budget Max */}
          <div className="flex items-center gap-2 bg-surface-subtle px-3 py-1.5 rounded-2xl border border-border-default">
            <label htmlFor="max-price-input" className="text-xs font-bold text-textMuted whitespace-nowrap">
              Max Budget:
            </label>
            <span className="text-xs font-black text-primary">Rp</span>
            <input
              id="max-price-input"
              type="number"
              placeholder="50000"
              value={filters.max_price || ""}
              onChange={(e) => onFilterChange("max_price", e.target.value)}
              className="bg-transparent border-none w-24 text-xs sm:text-sm font-black text-textMain focus:outline-none"
              min="0"
              step="5000"
            />
          </div>
        </div>

        {/* Pilihan Suasana / Kebutuhan Kunjungan */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs font-black uppercase tracking-wider text-textMuted mr-1">
            Kebutuhan / Suasana:
          </span>
          {vibeOptions.map((vibe) => {
            const active = filters.vibe === vibe.key;
            return (
              <button
                key={vibe.key}
                type="button"
                onClick={() => onFilterChange("vibe", active ? "" : vibe.key)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all min-h-touch ${
                  active
                    ? "bg-textMain text-white shadow-sm ring-2 ring-textMain/20"
                    : "bg-surface text-textMuted border border-border-default hover:border-textMain/40 hover:text-textMain"
                }`}
                aria-pressed={active}
              >
                <span>{vibe.label}</span>
              </button>
            );
          })}
        </div>

        {/* Indikator Filter Aktif & Reset Action */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-textMuted">
              Ditemukan:
            </span>
            <span className="bg-primary-light text-primary px-2.5 py-0.5 rounded-full text-xs font-black border border-primary-border">
              {totalResults} Kedai Kopi
            </span>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-error hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded-xl transition-colors min-h-touch"
              aria-label="Reset semua filter yang sedang aktif"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Filter</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
