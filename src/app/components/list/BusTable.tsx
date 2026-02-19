"use client";
import React from "react";
import Image from "next/image";

export default function BusTable({
  busList,
  status,
}: {
  busList: any[]; // Type 'any[]' makes it an array of any type
  status: any;
}) {
  // Ensure busList is an array and if not, fallback to an empty array
  const safeBusList = Array.isArray(busList) ? busList : [];

  return (
    <div className="w-full sm:mt-8 md:mt-0">
      <div className="flex justify-center">
        <div className="p-4 space-y-2 overflow-x-auto">
          <div
            className={`w-full md:h-[370px] overflow-y-auto ${
              status.setting?.theme === "light" ? "bg-white" : "bg-black"
            }`}
          >
            {/* Safely iterate through busList */}
            {safeBusList.length > 0 ? (
              safeBusList.map((row, index) => (
                <div key={index} className="pb-1 text-black">
                  <div
                    className={`flex space-x-1 sm:space-x-2 ${
                      index % 2 === 0 ? "bg-[#faefc3]" : "bg-[#e9cdcd]"
                    }`}
                  >
                    <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[45px] md:w-[90px] text-[12px] sm:text-[16px] md:text-[16px]">
                      {index + 1}
                    </p>
                    <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[72px] md:w-[144px] text-[12px] sm:text-[16px] md:text-[16px]">
                      {row.bus_code.length > 2
                        ? row.bus_code.slice(0, 2) + " " + row.bus_code.slice(2)
                        : row.bus_code}
                    </p>
                    <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[90px] sm:w-[120px] md:w-[180px] text-[11px] sm:text-[16px] md:text-[16px]">
                      {row.plate_number.length > 5
                        ? row.plate_number.slice(0, 5) +
                          " " +
                          row.plate_number.slice(5)
                        : row.plate_number}
                    </p>
                    <p className="border border-gray-300 rounded-sm flex justify-center px-2 items-center w-[140px] sm:w-[200px] md:w-[250px] text-[12px] sm:text-[16px] md:text-[16px]">
                      {status.setting?.lang === "en"
                        ? row.driver_full_name_en.trim()
                        : row.driver_full_name_amh.trim()}
                    </p>
                    <p className="border border-gray-300 rounded-sm flex justify-center px-2 items-center w-[140px] sm:w-[200px] md:w-[250px] text-[12px] sm:text-[16px] md:text-[16px]">
                      {status.setting?.lang === "en"
                        ? row.supportive_full_name_en.trim()
                        : row.supportive_full_name_amh.trim()}
                    </p>
                    <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[90px] sm:w-[120px] md:w-[180px] text-[11px] sm:text-[16px] md:text-[16px]">
                      {row.passenger_seats}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center text-gray-500 p-4">
                {/* More prominent no data message */}
                No bus assignments found.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
