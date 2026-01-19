"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

interface SeatTableRowProps {
  seat: any;
  index: number;
  hoveredIndex: number | null;
  setHoveredIndex: (index: number | null) => void;
  status: any
}

export default function SeatTableRow({ seat, index, hoveredIndex, setHoveredIndex, status }: SeatTableRowProps) {
  return (
    <div className="pb-1 text-black">
      <div className={`flex space-x-2 ${index % 2 === 0 ? "bg-[#faefc3]" : "bg-[#e9cdcd]"}`}>
        <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[45px] md:w-[90px] text-sm md:text-[16px]">{index + 1}</p>
        <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[72px] md:w-[144px] text-sm md:text-[16px]">{seat.seat_number}</p>
        <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[140px] sm:w-[200px] md:w-[250px] text-[11px] sm:text-[16px] md:text-[16px]">{seat.full_name}</p>
        <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[90px] sm:w-[120px] md:w-[180px] text-sm md:text-[16px]">
          {seat.travel_status && seat.travel_status.toLowerCase() === "checked" ? `✅ ${status.setting?.lang === "en" ? "Checked" : "ተረጋግጧል"}` : `☐ ${status.setting?.lang === "en" ? "Not yet !!": "ገና አልተረጋገጠም!!"}`}
        </p>
        <div className="flex justify-between items-center w-[110px] sm:w-[130px] md:w-[230px] text-sm md:text-[16px]">
          <p className="border border-gray-300 rounded-sm h-full w-[80px] sm:w-[110px] md:w-[200px] flex justify-center items-center">{seat.bording_station}</p>
          <Link href={{ pathname: "/components/call", query: { phone: seat.phone, name: seat.full_name } }}>
            <Image
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="cursor-pointer w-[20px] sm:w-[24px]"
              src={hoveredIndex === index ? "/assets/icons/cell_phone_hover.svg" : "/assets/icons/cell_phone.svg"}
              alt="cell"
              width={24}
              height={24}
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
