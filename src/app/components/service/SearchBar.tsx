
// ===============================
// components/service/SearchBar.tsx
// ===============================
import React from "react";

interface Props {
  theme: string;
  lang: string;
  searchTerm: string;
  setSearchTerm: (v: string) => void;
}

export default function SearchBar({ theme, lang, searchTerm, setSearchTerm }: Props) {
  return (
    <div
      className={`fixed top-16 left-0 w-full z-40 py-4 text-center shadow-md ${
        theme === "light" ? "bg-white" : "bg-gray-700"
      }`}
    >
      <p
        className={`text-xl sm:text-2xl font-bold ${
          theme === "light" ? "text-black" : "text-white"
        }`}
      >
        {lang === "en" ? "Pick the service you want" : "የሚፈልጉተን አገልግሎት ይምረጡ"}
      </p>

      <div className="mt-4 px-6">
        <input
          type="text"
          placeholder={lang === "en" ? "Search service..." : "አገልግሎት ይፈልጉ..."}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={`w-full max-w-md mx-auto block p-2 rounded-lg border focus:outline-none ${
            theme === "light"
              ? "bg-gray-100 border-gray-300 text-black"
              : "bg-gray-800 border-gray-600 text-white"
          }`}
        />
      </div>
    </div>
  );
}

