"use client";
import React from "react";
import { useGlobalState } from "@/app/globalContext/GlobalState";
import { sortedDestinationCityPair } from "@/tools/constants";

interface Props {
  region: string;
  filteredCities: typeof sortedDestinationCityPair;
  selectedCities: number[];
  setSelectedCities: React.Dispatch<React.SetStateAction<number[]>>;
  error?: string;
}

export default function CityCheckboxPanel({
  region,
  filteredCities,
  selectedCities,
  setSelectedCities,
  error,
}: Props) {
  const { status } = useGlobalState();

  const allSelected =
    filteredCities.length > 0 &&
    selectedCities.length === filteredCities.length;

  const toggleCity = (index: number) => {
    setSelectedCities((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const toggleAll = () => {
    setSelectedCities(allSelected ? [] : filteredCities.map((_, i) => i));
  };

  return (
    <div className="w-full">
      <label className="block mb-1">
        {status.setting?.lang === "en" ? "Cities" : "ከተሞች"}
      </label>

      <div
        className={`border rounded-md p-2 ${
          !region
            ? `cursor-not-allowed ${
                status.setting?.theme === "light"
                  ? "bg-gray-100"
                  : "bg-gray-600"
              }`
            : status.setting?.theme === "light"
            ? "bg-white"
            : "bg-gray-900 text-white"
        }`}
      >
        {/* Select All */}
        <div className="flex items-center gap-2 pb-2 border-b">
          <input
            type="checkbox"
            disabled={!region}
            checked={allSelected}
            onChange={toggleAll}
          />
          <span className="font-medium">
            {status.setting?.lang === "en" ? "Select All" : "ሁሉንም ምረጥ"}
          </span>
        </div>

        {/* City list */}
        <div className="max-h-[220px] overflow-y-auto mt-2 grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1">
          {filteredCities.length === 0 && (
            <p className="text-sm text-gray-400 col-span-2">
              {status.setting?.lang === "en"
                ? "Select region first"
                : "መጀመሪያ ክልል ይምረጡ"}
            </p>
          )}

          {filteredCities.map((city, index) => (
            <label
              key={index}
              className="flex items-center gap-2 cursor-pointer hover:bg-[#5376f6b0] p-1 rounded"
            >
              <input
                type="checkbox"
                disabled={!region}
                checked={selectedCities.includes(index)}
                onChange={() => toggleCity(index)}
              />
              <span>{status.setting?.lang === "en" ? city.en : city.amh}</span>
            </label>
          ))}
        </div>
      </div>

      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
