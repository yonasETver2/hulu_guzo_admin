"use client";
import React, { useState } from "react";
import { useGlobalState } from "@/app/globalContext/GlobalState";
import RegionDropdown from "./RegionDropdown";
import CityDropdown from "./CityDropdown";
import { sortedDestinationCityPair } from "@/tools/constants";

export default function CityForm() {
  const { status } = useGlobalState();

  const [region, setRegion] = useState("");
  const [regionAmh, setRegionAmh] = useState("");
  const [selectedCities, setSelectedCities] = useState<number[]>([]);
  const [errors, setErrors] = useState<{ region?: string; city?: string }>({});
  const [isOpenRegion, setIsOpenRegion] = useState(false);
  const [filteredCities, setFilteredCities] = useState<
    typeof sortedDestinationCityPair
  >([]);

  const handleRegionSelect = (index: number) => {
    const selectedRegion = require("@/tools/constants").sortedRegions[index];
    setRegion(selectedRegion.en);
    setRegionAmh(selectedRegion.amh);
    setIsOpenRegion(false);

    const filtered = sortedDestinationCityPair.filter(
      (city) => city.region === selectedRegion.en
    );

    setFilteredCities(filtered);
    setSelectedCities([]);
  };

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!region) {
      newErrors.region =
        status.setting?.lang === "en"
          ? "Please select a region"
          : "እባክዎ ክልል ይምረጡ";
    }
    if (selectedCities.length === 0) {
      newErrors.city =
        status.setting?.lang === "en"
          ? "Please select at least one city"
          : "እባክዎ ከተማ ይምረጡ";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Prepare the cities array
    const cities = selectedCities.map((i) => ({
      en: filteredCities[i].en,
      amh: filteredCities[i].amh,
    }));

    try {
      const res = await fetch("/api/city/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ region, cities, status }),
      });

      const data = await res.json();

      if (!data.success) {
        alert(data.error); // show error from API (e.g., duplicate city)
        return;
      }

      alert(
        data.message || status.setting?.lang === "en"
          ? "Cities registered successfully!"
          : "ከተማ በተሳካ ሁኔታ ተመዝግቧል"
      );

      // Reset form
      setRegion("");
      setRegionAmh("");
      setFilteredCities([]);
      setSelectedCities([]);
    } catch (err) {
      console.error(err);
      alert(
        status.setting?.lang === "en"
          ? "Something went wrong while registering cities."
          : "ከተሞች በሚመዘገቡበት ወቅት የሆነ ችግር አጋጥሟል"
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 w-full md:w-[900px] border p-4 rounded-md"
    >
      <div className="grid md:grid-cols-2 gap-4">
        <RegionDropdown
          region={region}
          regionAmh={regionAmh}
          isOpenRegion={isOpenRegion}
          toggleDropdownRegion={() => setIsOpenRegion(!isOpenRegion)}
          handleRegionSelect={handleRegionSelect}
          error={errors.region}
        />

        <CityDropdown
          region={region}
          filteredCities={filteredCities}
          selectedCities={selectedCities}
          setSelectedCities={setSelectedCities}
          error={errors.city}
        />
      </div>

      <button
        type="submit"
        className="w-full p-2 bg-[#5376f6] text-white rounded-md cursor-pointer"
      >
        {status.setting?.lang === "en" ? "Submit" : "ያስገቡ"}
      </button>
    </form>
  );
}
