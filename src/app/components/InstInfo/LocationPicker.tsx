import React from "react";

interface Props {
  latitude: string;
  longitude: string;
  setLatitude: (v: string) => void;
  setLongitude: (v: string) => void;
  onUseCurrent: () => void;
  error?: string;
  lang?: string;
}

export function LocationPicker({
  latitude,
  longitude,
  setLatitude,
  setLongitude,
  onUseCurrent,
  error,
  lang = "en",
}: Props) {
  return (
    <div>
      <label className="block mb-1">
        {lang === "en" ? "Location (Lat, Long)" : "መገኛ (Lat, Long)"}
      </label>

      <div className="flex gap-2">
        <input
          placeholder="Latitude"
          value={latitude}
          onChange={(e) => setLatitude(e.target.value)}
          className="border p-2 rounded-md w-1/2"
        />
        <input
          placeholder="Longitude"
          value={longitude}
          onChange={(e) => setLongitude(e.target.value)}
          className="border p-2 rounded-md w-1/2"
        />
      </div>

      <button
        type="button"
        onClick={onUseCurrent}
        className="mt-2 w-full cursor-pointer bg-gray-500 text-white rounded-md p-2"
      >
        {lang === "en" ? "Use Current Location" : "አሁናዊ መገኛን ይውሰዱ"}
      </button>

      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
