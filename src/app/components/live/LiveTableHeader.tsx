"use client";
import React from "react";
import Image from "next/image";
import { useGlobalState } from "@/app/globalContext/GlobalState";

export default function LiveTableHeader() {
  const { status } = useGlobalState();

  return (
    <div className={`flex w-full space-x-1 sm:space-x-2 ${
                  status.setting?.theme === "light" ? "bg-white" : "bg-gray-600"
                }`}>
      <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[45px] md:w-[90px] text-[12px] sm:text-[16px] md:text-[16px]">
        {status.setting?.lang === "en" ? "SN" : "ተ.ቁ"}
      </p>
      <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[72px] md:w-[144px] text-[12px] sm:text-[16px] md:text-[16px]">
        {status.setting?.lang === "en" ? "Bus Code" : "የአውቶቢስ ቁጥር"}
      </p>
      <p className="border border-gray-300 rounded-sm flex justify-between px-2 items-center w-[140px] sm:w-[200px] md:w-[250px] text-[12px] sm:text-[16px] md:text-[16px]">
        {status.setting?.lang === "en" ? "From" : "ከ"}
      </p>
      <p className="border border-gray-300 rounded-sm flex justify-between px-2 items-center w-[140px] sm:w-[200px] md:w-[250px] text-[12px] sm:text-[16px] md:text-[16px]">
        {status.setting?.lang === "en" ? "To" : "እስከ"}
      </p>
      <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[90px] sm:w-[120px] md:w-[180px] text-[11px] sm:text-[16px] md:text-[16px]">
        {status.setting?.lang === "en" ? "Date" : "ቀን"}
      </p>
      <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[90px] sm:w-[120px] md:w-[180px] text-[11px] sm:text-[16px] md:text-[16px]">
        <span>
          <Image
            src={
              status.setting?.theme === "light"
                ? "/assets/icons/seat.svg"
                : "/assets/icons/seat_white.svg"
            }
            alt="seat"
            width={12}
            height={12}
            className="w-[14px] sm:w-[16px]"
          />
        </span>
        {status.setting?.lang === "en" ? "Seat" : "ወንበር"}
      </p>
    </div>
  );
}
