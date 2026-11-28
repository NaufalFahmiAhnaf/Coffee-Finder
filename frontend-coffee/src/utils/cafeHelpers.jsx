import React from "react";
import { Wifi, Wind, Zap, Cigarette } from "lucide-react";

export const defaultCafeImages = [
  "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=700&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=700&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=700&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=700&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=700&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1497636577773-f1231844b336?w=700&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1525610553991-2bede1a236e2?w=700&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=700&auto=format&fit=crop&q=80",
];

export const getCafeImage = (shop, idx = 0) => {
  const fallback = defaultCafeImages[idx % defaultCafeImages.length];
  if (!shop?.image_url) return fallback;
  if (shop.image_url.includes("googleusercontent.com")) {
    return fallback;
  }
  return shop.image_url;
};

export const facilityIcons = {
  wifi: <Wifi className="w-4 h-4" aria-hidden="true" />,
  outdoor: <Wind className="w-4 h-4" aria-hidden="true" />,
  ac: <Wind className="w-4 h-4" aria-hidden="true" />,
  sockets: <Zap className="w-4 h-4" aria-hidden="true" />,
  smoking_room: <Cigarette className="w-4 h-4" aria-hidden="true" />,
};

export const facilityLabels = {
  wifi: "Wi-Fi Cepat",
  outdoor: "Area Terbuka",
  ac: "Ruangan Ber-AC",
  sockets: "Stopkontak/Colokan",
  smoking_room: "Smoking Area",
};
