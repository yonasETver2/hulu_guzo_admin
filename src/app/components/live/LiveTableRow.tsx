"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useGlobalState } from "@/app/globalContext/GlobalState";
import {
  getCityName,
  formatGregDateMonthYear,
  formatGreg12Hour,
  formatEthiopianDateMonthYear,
  formatEthiopianTime,
  parseAmPmTime,
} from "@/tools/constants";

interface LiveTableRowProps {
  item: any;
  index: number;
  isInfo: number | null;
  handelInfo: (index: number | null) => void;
}

export default function LiveTableRow({
  item,
  index,
  isInfo,
  handelInfo,
}: LiveTableRowProps) {
  const { status } = useGlobalState();

  return (
    <div className="pb-1 text-black">
      <div
        className={`flex space-x-1 sm:space-x-2 ${
          index % 2 === 0 ? "bg-[#faefc3]" : "bg-[#e9cdcd]"
        }`}
      >
        <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[45px] md:w-[90px] text-[12px] sm:text-[16px] md:text-[16px]">
          {index + 1}
        </p>
        <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[72px] md:w-[144px] text-[12px] sm:text-[16px] md:text-[16px]">
          {item.BusCode}
        </p>
        <p className="border border-gray-300 rounded-sm flex justify-between px-2 items-center w-[140px] sm:w-[200px] md:w-[250px] text-[12px] sm:text-[16px] md:text-[16px]">
          {getCityName(item.SourceCity, status.setting?.lang)}
        </p>
        <p className="border border-gray-300 rounded-sm flex justify-between px-2 items-center w-[140px] sm:w-[200px] md:w-[250px] text-[12px] sm:text-[16px] md:text-[16px]">
          {getCityName(item.DestinationCity, status.setting?.lang)}
        </p>
        <div className="border border-gray-300 rounded-sm flex justify-center items-center w-[90px] sm:w-[120px] md:w-[180px] text-[12px] sm:text-[16px] md:text-[16px]">
          <div className="text-center">
            <p>
              {status.setting?.lang === "en"
                ? formatGregDateMonthYear(new Date(item.TripDate))
                : formatEthiopianDateMonthYear(new Date(item.TripDate))}
            </p>
            <p>
              {status.setting?.lang === "en"
                ? formatGreg12Hour(new Date(`1970-01-01T${item.TripTime}`))
                : formatEthiopianTime(
                    parseAmPmTime(
                      formatGreg12Hour(new Date(`1970-01-01T${item.TripTime}`)),
                    ),
                  )}
            </p>
          </div>
        </div>
        <div className="flex w-[90px] sm:w-[120px] md:w-[180px] justify-between">
          <p className="border border-gray-300 rounded-sm flex justify-center items-center px-1 text-[11px] sm:text-[16px] md:text-[16px] w-[80%] sm:w-[85%]">
            {item.TotalSeatsReserved}
          </p>
          <Link
            className="flex justify-center items-center"
            href={{
              pathname: "/components/live_gps",
              query: {
                bus_code: item.BusCode,
                source_city: item.SourceCity,
                destination_city: item.DestinationCity,
                date: new Date(item.TripDate).toLocaleDateString(),
                time: item.TripTime,
              },
            }}
          >
            <Image
              onMouseEnter={() => handelInfo(index)}
              onMouseLeave={() => handelInfo(null)}
              src={
                isInfo === index
                  ? "/assets/icons/info_circl_hover.svg"
                  : "/assets/icons/info_circl.svg"
              }
              alt="info"
              width={12}
              height={12}
              className="cursor-pointer w-[15px] sm:w-[20px]"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
