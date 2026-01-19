"use client";
import React from "react";
import Image from "next/image";
import { useGlobalState } from "@/app/globalContext/GlobalState";

export default function SeatTableHeader() {
  const { status } = useGlobalState();

  return (
    <div
      className={`flex w-full space-x-2 ${
        status.setting?.theme === "light" ? "bg-white" : "bg-gray-600"
      }`}
    >
      <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[45px] md:w-[90px] text-sm md:text-[16px]">
        {status.setting?.lang === "en" ? "SN" : "ተቁ"}
      </p>
      <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[72px] md:w-[144px] text-sm md:text-[16px]">
        #{status.setting?.lang === "en" ? "Seat" : "ወንበር"}{" "}
        <Image
          src={
            status.setting?.theme === "light"
              ? "/assets/icons/seat.svg"
              : "/assets/icons/seat_white.svg"
          }
          alt="seat"
          width={16}
          height={16}
          className="w-[14px] sm:w-[16px]"
        />
      </p>
      <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[140px] sm:w-[200px] md:w-[250px] text-[11px] sm:text-[16px] md:text-[16px]">
        {status.setting?.lang === "en" ? "Name" : "ስም"}
      </p>
      <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[90px] sm:w-[120px] md:w-[180px] text-sm md:text-[16px]">
        {status.setting?.lang === "en" ? "CheckIn" : "መረጋገጥ"}
      </p>
      <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[110px] sm:w-[170px] md:w-[270px] text-sm md:text-[16px]">
        {status.setting?.lang === "en" ? "Wait Station" : "መሳፈሪያ ቦታ"}
      </p>
    </div>
  );
}
