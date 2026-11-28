import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { motion, AnimatePresence } from "framer-motion";
import {
  Coffee,
  Search,
  MapPin,
  Plus,
  X,
  Sparkles,
  LogOut,
  Map as MapIcon,
  Grid,
  Loader2,
  Star,
} from "lucide-react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { GoogleGenAI } from "@google/genai";

import CoffeeCard from "../components/CoffeeCard";
import CardSkeleton from "../components/CardSkeleton";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import CoffeeDetailModal from "../components/CoffeeDetailModal";
import CoffeeCompareModal from "../components/CoffeeCompareModal";
import CompareFloatingBar from "../components/CompareFloatingBar";
import FilterBar from "../components/FilterBar";

// Perbaikan Icon Leaflet default
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// Icon Marker Pengguna
const userIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/149/149071.png",
  iconSize: [36, 36],
  iconAnchor: [18, 36],
  popupAnchor: [0, -36],
});

// Icon Marker Normal Kafe
const cafeIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-orange.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Icon Marker Kafe Terpilih / Highlight
const activeCafeIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [32, 50],
  iconAnchor: [16, 50],
  popupAnchor: [1, -40],
  shadowSize: [50, 50]
});

function MapUpdater({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      const timer = setTimeout(() => map.invalidateSize(), 300);
      return () => clearTimeout(timer);
    }
  }, [center, map]);
  return null;
}

function FlyToController({ targetCoord }) {
  const map = useMap();
  useEffect(() => {
    if (targetCoord && targetCoord.lat && targetCoord.lng) {
      map.flyTo([targetCoord.lat, targetCoord.lng], 15, {
        duration: 1.2,
      });
    }
  }, [targetCoord, map]);
  return null;
}

function BoundsUpdater({ points }) {
  const map = useMap();
  useEffect(() => {
    if (points && points.length > 0) {
      const validPoints = points.filter((p) => p.latitude && p.longitude);
      if (validPoints.length > 0) {
        const bounds = L.latLngBounds(
          validPoints.map((p) => [p.latitude, p.longitude]),
        );
        map.fitBounds(bounds, { padding: [40, 40], maxZoom: 14 });
      }
    }
  }, [points, map]);
  return null;
}

const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
    Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLon / 2) *
    Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

export default function Dashboard() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [userCoords, setUserCoords] = useState({
    lat: -7.250445,
    lng: 112.768845,
  });
  const [coffeeShops, setCoffeeShops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");
  const [showMap, setShowMap] = useState(true);

  // Filter State
  const [filters, setFilters] = useState({
    q: "",
    max_price: "",
    facilities: [],
    vibe: "",
    sort_by: "nearest",
  });

  // Interaktivitas & State Tambahan
  const [selectedShopForDetail, setSelectedShopForDetail] = useState(null);
  const [activeMapShopId, setActiveMapShopId] = useState(null);
  const [flyToTarget, setFlyToTarget] = useState(null);
  const [comparedShops, setComparedShops] = useState([]);
  const [showCompareModal, setShowCompareModal] = useState(false);

  // AI Smart Search State
  const [aiQuery, setAiQuery] = useState("");
  const [isAiProcessing, setIsAiProcessing] = useState(false);

  // Form Pengajuan Kafe
  const [showAddCafe, setShowAddCafe] = useState(false);
  const [submittingCafe, setSubmittingCafe] = useState(false);
  const [searchingAddress, setSearchingAddress] = useState(false);
  const [cafeForm, setCafeForm] = useState({
    name: "",
    description: "",
    address: "",
    price: 25000,
    rating: 4.5,
    image_url: "",
    latitude: -7.250445,
    longitude: 112.768845,
    facilities: {
      wifi: false,
      outdoor: false,
      ac: false,
      sockets: false,
      smoking_room: false,
    },
    submitted_by: "",
  });

  // Ref untuk Leaflet Marker popups
  const markerRefs = useRef({});

  useEffect(() => {
    const storedUser = localStorage.getItem("coffee_user");
    const storedCoords = localStorage.getItem("coffee_coords");
    if (!storedUser) {
      navigate("/");
      return;
    }
    setUsername(storedUser);

    const initialCoords = storedCoords
      ? JSON.parse(storedCoords)
      : { lat: -7.250445, lng: 112.768845 };

    setUserCoords(initialCoords);
    setCafeForm((prev) => ({
      ...prev,
      submitted_by: storedUser,
      latitude: initialCoords.lat,
      longitude: initialCoords.lng,
    }));

    fetchCoffeeShops(filters, initialCoords);
  }, [navigate]);

  const fetchCoffeeShops = async (currentFilters, coords = userCoords) => {
    setLoading(true);
    setFetchError("");
    try {
      const params = new URLSearchParams();
      if (coords?.lat) params.append("lat", coords.lat);
      if (coords?.lng) params.append("lng", coords.lng);

      if (currentFilters.q) params.append("q", currentFilters.q);
      if (currentFilters.max_price && Number(currentFilters.max_price) > 0) {
        params.append("max_price", currentFilters.max_price);
      }

      if (currentFilters.sort_by && currentFilters.sort_by !== "nearest") {
        params.append("sort_by", currentFilters.sort_by);
      }
      if (currentFilters.facilities.length > 0) {
        currentFilters.facilities.forEach((f) =>
          params.append("facilities[]", f),
        );
      }

      const res = await axios.get(`/api/coffee-shops?${params.toString()}`);
      let data = res.data.data;

      if (!Array.isArray(data)) {
        setCoffeeShops([]);
        return;
      }

      // Hitung jarak dari posisi user
      data = data.map((shop) => ({
        ...shop,
        distance: calculateDistance(
          coords?.lat || -7.250445,
          coords?.lng || 112.768845,
          shop.latitude,
          shop.longitude,
        ),
      }));

      // Filter lokal untuk search q (jika backend tidak full-text search)
      if (currentFilters.q && currentFilters.q.trim()) {
        const queryLower = currentFilters.q.toLowerCase().trim();
        data = data.filter(
          (s) =>
            s.name.toLowerCase().includes(queryLower) ||
            (s.address && s.address.toLowerCase().includes(queryLower)),
        );
      }

      // Filter lokal max price
      if (currentFilters.max_price && Number(currentFilters.max_price) > 0) {
        data = data.filter((s) => s.price <= Number(currentFilters.max_price));
      }

      // Filter lokal facilities
      if (currentFilters.facilities.length > 0) {
        data = data.filter((s) =>
          currentFilters.facilities.every((f) => s.facilities && s.facilities[f]),
        );
      }

      // Filter lokal berdasarkan kebutuhan / suasana kunjungan (dipetakan ke fasilitas riil)
      if (currentFilters.vibe) {
        data = data.filter((s) => {
          const f = s.facilities || {};
          if (currentFilters.vibe === "bekerja") return f.wifi && f.sockets;
          if (currentFilters.vibe === "belajar") return f.wifi && f.ac;
          if (currentFilters.vibe === "bersantai") return f.outdoor || f.ac;
          if (currentFilters.vibe === "berkumpul") return f.outdoor || f.smoking_room || s.price <= 30000;
          return true;
        });
      }

      // Pengurutan
      if (currentFilters.sort_by === "nearest") {
        data.sort((a, b) => a.distance - b.distance);
      } else if (currentFilters.sort_by === "rating") {
        data.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      } else if (currentFilters.sort_by === "price_asc") {
        data.sort((a, b) => a.price - b.price);
      } else if (currentFilters.sort_by === "price_desc") {
        data.sort((a, b) => b.price - a.price);
      }

      setCoffeeShops(data);
    } catch (error) {
      console.error("Gagal mengambil data kedai kopi:", error);
      setFetchError("Gagal menghubungi server untuk memuat data kedai kopi.");
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    const updated = { ...filters, [key]: value };
    setFilters(updated);
    fetchCoffeeShops(updated);
  };

  const handleResetFilters = () => {
    const reset = {
      q: "",
      max_price: "",
      facilities: [],
      vibe: "",
      sort_by: "nearest",
    };
    setFilters(reset);
    fetchCoffeeShops(reset);
    toast.info("Filter telah direset ke default.");
  };

  // AI Smart Search Handler
  const handleAiSearch = async () => {
    if (!aiQuery.trim()) return;
    setIsAiProcessing(true);

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      let detectedFilters = { q: "", facilities: [], max_price: "" };

      if (apiKey) {
        const ai = new GoogleGenAI({ apiKey });
        const prompt = `
          Extract coffee shop preferences from this text: "${aiQuery}".
          Return a strict JSON object with these keys:
          - q: (string, if they mention a specific name or area, else empty string)
          - facilities: (array of strings, choose only from: ["wifi", "outdoor", "ac", "sockets", "smoking_room"])
          - max_price: (number, if they mention a max price like 'under 30k' -> 30000, else empty string)
          Only return valid JSON, no markdown.
        `;
        const response = await ai.models.generateContent({
          model: "gemini-1.5-flash",
          contents: prompt,
        });
        const text = response
          .text()
          .replace(/```json/g, "")
          .replace(/```/g, "")
          .trim();
        detectedFilters = JSON.parse(text);
      } else {
        const lowerQ = aiQuery.toLowerCase();
        if (lowerQ.includes("wifi")) detectedFilters.facilities.push("wifi");
        if (lowerQ.includes("outdoor") || lowerQ.includes("luar"))
          detectedFilters.facilities.push("outdoor");
        if (
          lowerQ.includes("ac") ||
          lowerQ.includes("dingin") ||
          lowerQ.includes("indoor")
        )
          detectedFilters.facilities.push("ac");
        if (lowerQ.includes("colokan") || lowerQ.includes("ngecas"))
          detectedFilters.facilities.push("sockets");
        if (lowerQ.includes("rokok") || lowerQ.includes("smoking"))
          detectedFilters.facilities.push("smoking_room");

        const priceMatch = lowerQ.match(/(\d+)\s*(rb|ribu|k)/);
        if (priceMatch) {
          detectedFilters.max_price = parseInt(priceMatch[1], 10) * 1000;
        }
      }

      const newFilters = {
        ...filters,
        facilities: detectedFilters.facilities || [],
        max_price: detectedFilters.max_price || "",
        q: detectedFilters.q || "",
      };
      setFilters(newFilters);
      fetchCoffeeShops(newFilters);
      toast.success("AI berhasil menerapkan preferensi pencarian Anda!");
      setAiQuery("");
    } catch (err) {
      console.error("AI Error:", err);
      toast.error("AI Smart Search mengalami kendala. Menggunakan filter standar.");
    } finally {
      setIsAiProcessing(false);
    }
  };

  // Sinkronisasi Peta & Kartu
  const handleSelectShopFromCard = (shop) => {
    setActiveMapShopId(shop.id);
    if (shop.latitude && shop.longitude) {
      setFlyToTarget({ lat: shop.latitude, lng: shop.longitude });
      if (!showMap) setShowMap(true);

      // Buka popup jika ref tersedia
      const marker = markerRefs.current[shop.id];
      if (marker) {
        marker.openPopup();
      }
    }
  };

  // Toggle Komparasi (Maksimal 3 Kedai)
  const handleToggleCompare = (shop) => {
    const isAlreadyAdded = comparedShops.some((s) => s.id === shop.id);
    if (isAlreadyAdded) {
      setComparedShops(comparedShops.filter((s) => s.id !== shop.id));
      toast.info(`${shop.name} dihapus dari perbandingan.`);
    } else {
      if (comparedShops.length >= 3) {
        toast.warning("Maksimal 3 kedai kopi untuk dibandingkan sekaligus.");
        return;
      }
      setComparedShops([...comparedShops, shop]);
      toast.success(`${shop.name} ditambahkan ke perbandingan!`);
    }
  };

  const handleRemoveFromCompare = (shopId) => {
    setComparedShops(comparedShops.filter((s) => s.id !== shopId));
  };

  const handleClearAllCompare = () => {
    setComparedShops([]);
    setShowCompareModal(false);
    toast.info("Daftar perbandingan dibersihkan.");
  };

  const openGoogleMaps = (latitude, longitude) => {
    const query = encodeURIComponent(`${latitude},${longitude}`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, "_blank");
  };

  // Form Submission Helper
  const handleCafeFormChange = (field, value) => {
    setCafeForm((prev) => ({ ...prev, [field]: value }));
  };

  const toggleCafeFacility = (facility) => {
    setCafeForm((prev) => ({
      ...prev,
      facilities: {
        ...prev.facilities,
        [facility]: !prev.facilities[facility],
      },
    }));
  };

  const handleGetCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation tidak didukung oleh browser Anda.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setCafeForm((prev) => ({
          ...prev,
          latitude: Number(latitude.toFixed(6)),
          longitude: Number(longitude.toFixed(6)),
        }));
        toast.success("Koordinat GPS berhasil disematkan!");
      },
      () => toast.error("Gagal mendapatkan izin lokasi GPS."),
    );
  };

  const handleSearchCoordsFromAddress = async () => {
    if (!cafeForm.address) {
      toast.warning("Silakan isi alamat terlebih dahulu.");
      return;
    }
    setSearchingAddress(true);
    try {
      const response = await axios.get(
        "https://nominatim.openstreetmap.org/search",
        {
          params: { q: cafeForm.address, format: "json", limit: 1 },
        },
      );
      if (response.data && response.data.length > 0) {
        const result = response.data[0];
        setCafeForm((prev) => ({
          ...prev,
          latitude: Number(parseFloat(result.lat).toFixed(6)),
          longitude: Number(parseFloat(result.lon).toFixed(6)),
        }));
        toast.success("Koordinat ditemukan dari alamat!");
      } else {
        toast.warning("Alamat tidak ditemukan di peta. Masukkan koordinat manual.");
      }
    } catch {
      toast.error("Gagal mencari koordinat via Nominatim.");
    } finally {
      setSearchingAddress(false);
    }
  };

  const submitCafeRequest = async (e) => {
    e.preventDefault();
    setSubmittingCafe(true);
    try {
      await axios.post("/api/coffee-shop-submissions", {
        ...cafeForm,
        price: Number(cafeForm.price),
        rating: Number(cafeForm.rating),
        latitude: Number(cafeForm.latitude),
        longitude: Number(cafeForm.longitude),
        facilities: Object.fromEntries(
          Object.entries(cafeForm.facilities).filter(([, val]) => val),
        ),
      });
      toast.success("Pengajuan kedai baru berhasil dikirim untuk review admin!");
      setShowAddCafe(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Gagal mengirim pengajuan.");
    } finally {
      setSubmittingCafe(false);
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans flex flex-col text-textMain">
      <ToastContainer position="top-center" autoClose={3000} />

      {/* HEADER NAVIGASI GLOBAL (WCAG Accessible) */}
      <header className="bg-surface border-b border-border-default sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-4">
            {/* Logo Identitas */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0 min-w-0">
              <div className="bg-primary-light p-2 sm:p-2.5 rounded-xl sm:rounded-2xl border border-primary-border shrink-0">
                <Coffee className="text-primary w-5 h-5 sm:w-7 sm:h-7" aria-hidden="true" />
              </div>
              <span className="text-lg sm:text-2xl font-black text-textMain tracking-tight truncate">
                Coffee<span className="text-primary">Finder</span>
              </span>
            </div>

            {/* AI Smart Search Bar (Desktop) */}
            <div className="hidden md:flex flex-1 max-w-xl mx-4">
              <div className="w-full flex items-center bg-surface-subtle border border-border-default rounded-2xl p-1.5 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all shadow-sm">
                <div className="pl-3.5 pr-2 text-primary">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                </div>
                <input
                  type="text"
                  placeholder="AI Smart Search: 'Cafe nyaman ada colokan under 30k'"
                  className="flex-1 bg-transparent border-none focus:outline-none text-textMain placeholder:text-textMuted/70 text-xs sm:text-sm py-2 font-medium"
                  value={aiQuery}
                  onChange={(e) => setAiQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAiSearch()}
                  aria-label="Pencarian cerdas berbasis AI"
                />
                <button
                  onClick={handleAiSearch}
                  disabled={isAiProcessing || !aiQuery.trim()}
                  className="bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-xl font-bold text-xs transition-all shadow-sm disabled:opacity-60 min-h-touch"
                >
                  {isAiProcessing ? "Memproses..." : "Cari AI"}
                </button>
              </div>
            </div>

            {/* User Profile & Actions */}
            <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
              <div className="hidden lg:block text-right">
                <p className="text-xs font-black text-textMain leading-tight">
                  {username}
                </p>
                <p className="text-[11px] text-textMuted font-medium">
                  Coffee Explorer
                </p>
              </div>

              <div
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-primary text-white flex items-center justify-center font-black text-sm shadow-sm"
                aria-label={`Profil ${username}`}
              >
                {username ? username.charAt(0).toUpperCase() : "U"}
              </div>

              <button
                onClick={() => setShowAddCafe(true)}
                className="inline-flex items-center gap-2 rounded-xl sm:rounded-2xl bg-primary-light hover:bg-primary text-primary hover:text-white px-3 sm:px-4 py-2 sm:py-2.5 text-xs font-bold transition-all border border-primary-border min-h-touch"
                aria-label="Tambah kedai kopi baru"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">Ajukan Kafe</span>
              </button>

              <button
                onClick={() => {
                  localStorage.clear();
                  navigate("/");
                }}
                className="p-2.5 text-textMuted hover:text-error hover:bg-rose-50 rounded-2xl transition-colors border border-border-default min-h-touch min-w-touch flex items-center justify-center"
                title="Keluar dari akun"
                aria-label="Keluar / Logout"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE AI SEARCH BAR */}
      <div className="md:hidden p-4 bg-surface border-b border-border-default">
        <div className="w-full flex items-center bg-surface-subtle border border-border-default rounded-2xl p-1 focus-within:border-primary">
          <input
            type="text"
            placeholder="AI Search: 'Ada wifi & colokan'..."
            className="flex-1 bg-transparent border-none focus:outline-none px-3 text-xs text-textMain font-medium"
            value={aiQuery}
            onChange={(e) => setAiQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAiSearch()}
          />
          <button
            onClick={handleAiSearch}
            disabled={isAiProcessing || !aiQuery.trim()}
            className="bg-primary text-white px-4 py-2 rounded-xl text-xs font-bold min-h-touch"
          >
            {isAiProcessing ? "..." : "Cari"}
          </button>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6">
        {/* MODAL / FORM ADD CAFE REQUEST */}
        {showAddCafe && (
          <motion.section
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl border border-primary-border bg-surface p-6 shadow-modal"
          >
            <div className="flex items-center justify-between gap-3 border-b border-border-default pb-4">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-primary">
                  Kontribusi Komunitas
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-textMain mt-1">
                  Ajukan Rekomendasi Kedai Kopi Baru
                </h2>
                <p className="text-xs text-textMuted">
                  Data yang Anda kirimkan akan ditinjau oleh tim kurator sebelum dipublikasikan.
                </p>
              </div>
              <button
                onClick={() => setShowAddCafe(false)}
                className="w-10 h-10 rounded-2xl border border-border-default bg-surface-subtle flex items-center justify-center text-textMuted hover:text-primary transition min-h-touch min-w-touch"
                aria-label="Tutup formulir pengajuan"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={submitCafeRequest} className="mt-6 grid gap-5 lg:grid-cols-2">
              <label className="grid gap-1.5 text-xs font-bold text-textMain">
                Nama Kedai Kopi *
                <input
                  required
                  value={cafeForm.name}
                  onChange={(e) => handleCafeFormChange("name", e.target.value)}
                  className="rounded-2xl border border-border-default bg-surface-subtle px-4 py-3 text-sm text-textMain outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 min-h-touch"
                  placeholder="Contoh: Titik Temu Coffee"
                />
              </label>

              <label className="grid gap-1.5 text-xs font-bold text-textMain">
                Alamat Lengkap *
                <input
                  required
                  value={cafeForm.address}
                  onChange={(e) => handleCafeFormChange("address", e.target.value)}
                  className="rounded-2xl border border-border-default bg-surface-subtle px-4 py-3 text-sm text-textMain outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 min-h-touch"
                  placeholder="Contoh: Jl. Ketintang Sel. No. 42"
                />
              </label>

              <label className="grid gap-1.5 text-xs font-bold text-textMain lg:col-span-2">
                Deskripsi Suasana & Keunggulan
                <textarea
                  value={cafeForm.description}
                  onChange={(e) => handleCafeFormChange("description", e.target.value)}
                  className="rounded-2xl border border-border-default bg-surface-subtle px-4 py-3 text-sm text-textMain outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  rows="3"
                  placeholder="Ceritakan suasana, kenyamanan tempat duduk, atau menu andalan..."
                />
              </label>

              <label className="grid gap-1.5 text-xs font-bold text-textMain">
                Estimasi Budget per Orang (Rp) *
                <input
                  type="number"
                  min="0"
                  required
                  value={cafeForm.price}
                  onChange={(e) => handleCafeFormChange("price", e.target.value)}
                  className="rounded-2xl border border-border-default bg-surface-subtle px-4 py-3 text-sm text-textMain outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 min-h-touch"
                />
              </label>

              <label className="grid gap-1.5 text-xs font-bold text-textMain">
                Rating Awal (0 - 5) *
                <input
                  type="number"
                  min="0"
                  max="5"
                  step="0.1"
                  required
                  value={cafeForm.rating}
                  onChange={(e) => handleCafeFormChange("rating", e.target.value)}
                  className="rounded-2xl border border-border-default bg-surface-subtle px-4 py-3 text-sm text-textMain outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 min-h-touch"
                />
              </label>

              {/* Pintasan Geocoding Koordinat */}
              <div className="lg:col-span-2 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleGetCurrentLocation}
                  className="inline-flex items-center gap-2 rounded-xl border border-border-default bg-surface px-4 py-2.5 text-xs font-bold text-textMain hover:border-primary hover:text-primary transition min-h-touch"
                >
                  <MapPin className="w-4 h-4 text-primary" aria-hidden="true" />
                  Gunakan Lokasi GPS Saya
                </button>
                <button
                  type="button"
                  onClick={handleSearchCoordsFromAddress}
                  disabled={searchingAddress}
                  className="inline-flex items-center gap-2 rounded-xl border border-border-default bg-surface px-4 py-2.5 text-xs font-bold text-textMain hover:border-primary hover:text-primary transition disabled:opacity-60 min-h-touch"
                >
                  {searchingAddress ? (
                    <Loader2 className="w-4 h-4 animate-spin text-primary" aria-hidden="true" />
                  ) : (
                    <Search className="w-4 h-4 text-primary" aria-hidden="true" />
                  )}
                  {searchingAddress ? "Mencari Koordinat..." : "Cari Koordinat dari Alamat"}
                </button>
              </div>

              <div className="lg:col-span-2">
                <p className="mb-2 text-xs font-bold text-textMain">
                  Fasilitas yang Tersedia
                </p>
                <div className="flex flex-wrap gap-2">
                  {Object.keys(cafeForm.facilities).map((fac) => (
                    <button
                      key={fac}
                      type="button"
                      onClick={() => toggleCafeFacility(fac)}
                      className={`rounded-xl border px-3.5 py-2 text-xs font-bold capitalize transition min-h-touch ${
                        cafeForm.facilities[fac]
                          ? "border-primary bg-primary text-white"
                          : "border-border-default bg-surface-subtle text-textMuted hover:border-primary/50"
                      }`}
                      aria-pressed={cafeForm.facilities[fac]}
                    >
                      {fac.replace("_", " ")}
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-2 flex items-center justify-end gap-3 pt-3 border-t border-border-default">
                <button
                  type="button"
                  onClick={() => setShowAddCafe(false)}
                  className="rounded-2xl border border-border-default bg-surface px-5 py-2.5 text-xs font-bold text-textMuted hover:text-textMain min-h-touch"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submittingCafe}
                  className="inline-flex items-center gap-2 rounded-2xl bg-primary hover:bg-primary-hover text-white px-6 py-2.5 text-xs font-bold transition shadow-md disabled:opacity-70 min-h-touch"
                >
                  {submittingCafe ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                  <span>Kirim Rekomendasi</span>
                </button>
              </div>
            </form>
          </motion.section>
        )}

        {/* FILTER & PENCARIAN REUSABLE */}
        <FilterBar
          filters={filters}
          totalResults={coffeeShops.length}
          onFilterChange={handleFilterChange}
          onResetFilters={handleResetFilters}
          aiQuery={aiQuery}
          setAiQuery={setAiQuery}
          onAiSearch={handleAiSearch}
          isAiProcessing={isAiProcessing}
        />

        {/* SECTION TOGGLE PETA INTERAKTIF */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <MapIcon className="w-5 h-5 text-primary" aria-hidden="true" />
            <h2 className="text-lg font-black text-textMain">
              Peta Lokasi Kedai Kopi
            </h2>
          </div>

          <button
            onClick={() => setShowMap(!showMap)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl border border-border-default bg-surface text-xs font-bold text-textMain hover:border-primary transition min-h-touch shadow-sm"
            aria-expanded={showMap}
            aria-label={showMap ? "Sembunyikan peta" : "Tampilkan peta"}
          >
            {showMap ? <Grid className="w-4 h-4 text-primary" /> : <MapIcon className="w-4 h-4 text-primary" />}
            <span>{showMap ? "Sembunyikan Peta" : "Tampilkan Peta"}</span>
          </button>
        </div>

        <AnimatePresence>
          {showMap && (
            <motion.section
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 420, opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="w-full rounded-3xl overflow-hidden shadow-card border border-border-default z-0 relative"
              aria-label="Peta interaktif kedai kopi"
            >
              <MapContainer
                center={[userCoords?.lat || -7.25, userCoords?.lng || 112.76]}
                zoom={13}
                style={{ height: "420px", width: "100%", zIndex: 1 }}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                />
                <MapUpdater center={[userCoords?.lat || -7.25, userCoords?.lng || 112.76]} />
                <FlyToController targetCoord={flyToTarget} />
                <BoundsUpdater points={coffeeShops} />

                {/* Marker Pengguna */}
                <Marker
                  position={[userCoords?.lat || -7.25, userCoords?.lng || 112.76]}
                  icon={userIcon}
                >
                  <Popup>
                    <div className="font-bold text-primary text-center text-xs">
                      📍 Lokasi Anda Saat Ini
                    </div>
                  </Popup>
                </Marker>

                {/* Marker Kafe */}
                {coffeeShops
                  .filter((s) => s.latitude && s.longitude)
                  .map((shop) => {
                    const isSelected = activeMapShopId === shop.id;
                    return (
                      <Marker
                        key={shop.id}
                        position={[shop.latitude, shop.longitude]}
                        icon={isSelected ? activeCafeIcon : cafeIcon}
                        ref={(ref) => {
                          if (ref) markerRefs.current[shop.id] = ref;
                        }}
                        eventHandlers={{
                          click: () => setActiveMapShopId(shop.id),
                        }}
                      >
                        <Popup>
                          <div className="p-1 max-w-[200px] font-sans">
                            <h4 className="font-black text-textMain text-sm mb-1 leading-snug">
                              {shop.name}
                            </h4>
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-amber-500 font-bold text-xs flex items-center gap-0.5">
                                <Star className="w-3 h-3 fill-amber-500" />
                                {shop.rating ? Number(shop.rating).toFixed(1) : "4.5"}
                              </span>
                              <span className="text-primary font-black text-xs">
                                Rp {Number(shop.price || 25000).toLocaleString("id-ID")}
                              </span>
                            </div>
                            <div className="flex gap-1.5 pt-1">
                              <button
                                onClick={() => setSelectedShopForDetail(shop)}
                                className="flex-1 bg-surface-subtle hover:bg-primary-light text-primary border border-primary/40 rounded-lg py-1.5 text-[11px] font-bold"
                              >
                                Detail
                              </button>
                              <button
                                onClick={() => openGoogleMaps(shop.latitude, shop.longitude)}
                                className="flex-1 bg-textMain hover:bg-black text-white rounded-lg py-1.5 text-[11px] font-bold"
                              >
                                Rute
                              </button>
                            </div>
                          </div>
                        </Popup>
                      </Marker>
                    );
                  })}
              </MapContainer>
            </motion.section>
          )}
        </AnimatePresence>

        {/* SECTION HASIL REKOMENDASI */}
        <section className="pt-4" aria-label="Daftar rekomendasi kedai kopi">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-black text-textMain tracking-tight">
                Rekomendasi Kedai Kopi
              </h2>
              <p className="text-xs text-textMuted mt-0.5">
                Pilih kedai favorit atau bandingkan fasilitas sebelum berkunjung
              </p>
            </div>
            <span className="bg-primary-light text-primary px-3.5 py-1.5 rounded-full text-xs font-black border border-primary-border">
              {coffeeShops.length} Tempat Tersedia
            </span>
          </div>

          {/* STATE HANDLING: LOADING, ERROR, EMPTY, ATAU DAFTAR KARTU */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-20">
              {Array.from({ length: 8 }).map((_, i) => (
                <CardSkeleton key={i} />
              ))}
            </div>
          ) : fetchError ? (
            <ErrorState
              message={fetchError}
              onRetry={() => fetchCoffeeShops(filters)}
            />
          ) : coffeeShops.length === 0 ? (
            <EmptyState onReset={handleResetFilters} />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-28">
              {coffeeShops.map((shop, idx) => (
                <CoffeeCard
                  key={shop.id}
                  shop={shop}
                  idx={idx}
                  isSelected={activeMapShopId === shop.id}
                  isCompared={comparedShops.some((s) => s.id === shop.id)}
                  onSelect={handleSelectShopFromCard}
                  onOpenDetail={(s) => setSelectedShopForDetail(s)}
                  onToggleCompare={handleToggleCompare}
                  onOpenMaps={openGoogleMaps}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* FLOATING BAR PERBANDINGAN (US6) */}
      <CompareFloatingBar
        comparedShops={comparedShops}
        onOpenCompareModal={() => setShowCompareModal(true)}
        onRemoveShop={handleRemoveFromCompare}
        onClearAll={handleClearAllCompare}
      />

      {/* MODAL DETAIL LENGKAP KEDAI (US7) */}
      {selectedShopForDetail && (
        <CoffeeDetailModal
          shop={selectedShopForDetail}
          onClose={() => setSelectedShopForDetail(null)}
          isCompared={comparedShops.some((s) => s.id === selectedShopForDetail.id)}
          onToggleCompare={handleToggleCompare}
          onOpenMaps={openGoogleMaps}
        />
      )}

      {/* MODAL PERBANDINGAN KOMPREHENSIF (US6) */}
      {showCompareModal && (
        <CoffeeCompareModal
          comparedShops={comparedShops}
          onClose={() => setShowCompareModal(false)}
          onRemoveShop={handleRemoveFromCompare}
          onClearAll={handleClearAllCompare}
          onOpenMaps={openGoogleMaps}
        />
      )}
    </div>
  );
}
