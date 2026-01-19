"use client";
import React from "react";
import Image from "next/image";

// Status type (partial, extend if needed)
interface Status {
  setting?: {
    lang?: "en" | "am";
    theme?: "light" | "dark";
  };
}

// Props type for BusInfo
interface BusInfoProps {
  status: Status;
  busCode: string | null;
  sourceCity: string | null;
  destinationCity: string | null;
  sourceCityAmh: string | null;
  destinationCityAmh: string | null;
}

export default function BusInfo({
  status,
  busCode,
  sourceCity,
  destinationCity,
  sourceCityAmh,
  destinationCityAmh,
}: BusInfoProps) {
  return (
    <div className="flex justify-between w-full px-4 py-2">
      <div>
        <p>
          {status.setting?.lang === "en" ? "Bus Code " : "የአውቶቢስ ቁጥር "}
          <span className="font-semibold">{busCode}</span>
        </p>
        <div className="flex items-center space-x-3">
          <p>{status.setting?.lang === "en" ? sourceCity : sourceCityAmh}</p>
          <Image
            src={
              status.setting?.theme === "light"
                ? "/assets/icons/bus.svg"
                : "/assets/icons/bus_white.svg"
            }
            alt="bus"
            width={24}
            height={24}
          />
          <p>
            {status.setting?.lang === "en"
              ? destinationCity
              : destinationCityAmh}
          </p>
        </div>
      </div>
    </div>
  );
}
