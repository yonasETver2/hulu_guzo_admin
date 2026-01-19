// ---------------------------
// components/supportive/SeatList.tsx
// ---------------------------
import React from "react";
import Image from "next/image";
import Link from "next/link";

type Seat = any;

type Props = {
  reservedSeats: Seat[];
  hoveredIndex: number | null;
  setHoveredIndex: (idx: number | null) => void;
  theme?: string;
  lang?: string;
};

export default function SeatList({
  reservedSeats,
  hoveredIndex,
  setHoveredIndex,
  theme,
  lang,
}: Props) {
  if (!reservedSeats?.length) {
    return (
      <p
        className={`text-center py-4 ${
          theme === "light" ? "bg-gray-50" : "bg-gray-900"
        } px-4`}
      >
        {" "}
        {lang === "en" ? "No reserved seats found." : "የተያዘ ወንበር አልተገኘም።"}
      </p>
    );
  }

  return (
    <>
      {reservedSeats.map((seat, index) => (
        <div key={index} className="pb-1 text-black">
          <div
            className={`flex space-x-1 sm:space-x-2 ${
              index % 2 === 0 ? "bg-[#faefc3]" : "bg-[#e9cdcd]"
            }`}
          >
            <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[45px] md:w-[90px] text-sm md:text-[16px]">
              {index + 1}
            </p>
            <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[72px] md:w-[144px] text-sm md:text-[16px]">
              {seat.seat_number}
            </p>
            <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[140px] sm:w-[200px] md:w-[250px] text-[11px] sm:text-[16px] md:text-[16px]">
              {seat.full_name}
            </p>
            <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[90px] sm:w-[120px] md:w-[180px] text-sm md:text-[16px]">
              {seat.travel_status &&
              seat.travel_status.toLowerCase() === "checked"
                ? `✅ ${lang === "en" ? "Checked" : "ታይታል"}`
                : `☐ ${lang === "en" ? "Not yet !!" : "ገና ነው !!"}`}
            </p>
            <div className="flex justify-between items-center w-[110px] sm:w-[130px] md:w-[230px] text-sm md:text-[16px]">
              <Link
                className="flex w-full h-full justify-between hover:bg-[#a3b6fa] border border-gray-300 rounded-sm"
                href={{
                  pathname: "/pages/call",
                  query: { phone: seat.phone, name: seat.full_name },
                }}
              >
                <p className=" h-full w-[80px] sm:w-[110px] md:w-[200px] flex justify-center items-center">
                  {seat.bording_station}
                </p>

                <Image
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className="cursor-pointer w-[20px] sm:w-[24px]"
                  src={
                    hoveredIndex === index
                      ? "/assets/icons/cell_phone_hover.svg"
                      : "/assets/icons/cell_phone.svg"
                  }
                  alt="cell"
                  width={24}
                  height={24}
                />
              </Link>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
