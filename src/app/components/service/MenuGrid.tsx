// ===============================
// components/service/MenuGrid.tsx
// ===============================
import React from "react";
import MenuCard from "./MenuCard";

interface Props {
  theme: string;
  lang: string;
  loading: boolean;
  error: string;
  items: any[];
}

export default function MenuGrid({ theme, lang, loading, error, items }: Props) {
  return (
    <div className="mt-32 flex-1 overflow-y-auto px-4 sm:px-10 pb-10">
      {loading ? (
        <p className="text-center mt-20 text-lg">
          {lang === "en" ? "Loading services..." : "አገልግሎት በመጫን ላይ..."}
        </p>
      ) : error ? (
        <p className="text-center mt-20 text-red-500">{error}</p>
      ) : items.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:mb-20">
          {items.map((item) => (
            <MenuCard key={item.id} {...item} />
          ))}
        </div>
      ) : (
        <p
          className={`text-center text-lg mt-20 ${
            theme === "light" ? "text-gray-700" : "text-gray-200"
          }`}
        >
          {lang === "en" ? "No matching service found." : "ተመሳሳይ አገልግሎት አልተገኘም።"}
        </p>
      )}
    </div>
  );
}

