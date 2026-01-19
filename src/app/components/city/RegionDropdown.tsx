"use client";
import React from "react";
import Image from "next/image";
import { useGlobalState } from "@/app/globalContext/GlobalState";
import { sortedRegions } from "@/tools/constants";

interface Props {
  region: string;
  regionAmh: string;
  isOpenRegion: boolean;
  toggleDropdownRegion: () => void;
  handleRegionSelect: (index: number) => void;
  error?: string;
}

export default function RegionDropdown({
  region,
  regionAmh,
  isOpenRegion,
  toggleDropdownRegion,
  handleRegionSelect,
  error,
}: Props) {
  const { status } = useGlobalState();

  return (
    <div className="w-full relative">
      <label className="block mb-1">
        {status.setting?.lang === "en" ? "Region Name" : "የክልል ስም"}
      </label>

      <div
        onClick={toggleDropdownRegion}
        className={`flex justify-between items-center border border-gray-400 px-2 py-2 rounded-md w-full cursor-pointer ${
          status.setting?.theme === "light" ? "bg-white" : "bg-gray-900 text-white"
        }`}
      >
        <span>
          {status.setting?.lang === "en" ? region || "Select Region" : regionAmh || "ክልል ይምረጡ"}
        </span>
        <Image
          src="/assets/icons/arrow_right.png"
          width={10}
          height={10}
          alt="arrow"
          className={`transition-transform duration-200 ${isOpenRegion ? "rotate-270" : "rotate-90"}`}
        />
      </div>

      {isOpenRegion && (
        <div
          className={`absolute z-30 w-full mt-1 border h-[130px] overflow-y-auto border-gray-400 rounded-md shadow-md ${
            status.setting?.theme === "light" ? "bg-gray-50" : "bg-gray-600"
          }`}
        >
          {sortedRegions.map((regionItem, index) => (
            <div
              key={index}
              onClick={() => handleRegionSelect(index)}
              className="p-2 hover:bg-[#5376f6b0] cursor-pointer"
            >
              {status.setting?.lang === "en" ? regionItem.en : regionItem.amh}
            </div>
          ))}
        </div>
      )}

      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
