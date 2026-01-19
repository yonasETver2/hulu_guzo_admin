"use client";
import React, { useState, useEffect } from "react";
import { useGlobalState } from "@/app/globalContext/GlobalState";
import { useSearchParams } from "next/navigation";
import NavigateToInst from "../inst_location/page";
import SortDropdown from "./SortDropdown";
import SeatTableHeader from "./SeatTableHeader";
import SeatTableRow from "./SeatTableRow";
import { getCityName } from "@/tools/constants";

export default function LiveGp() {
  const { status } = useGlobalState();
  const [isOpenSort, setIsOpenSort] = useState(false);
  const [sortConfig, setSortConfig] = useState({
    column: "seat_number",
    direction: "asc",
  });
  const [reservedSeats, setReservedSeats] = useState<any[]>([]);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const searchParams = useSearchParams();

  const bus_code = searchParams.get("bus_code") || "";
  const source_city = searchParams.get("source_city") || "";
  const destination_city = searchParams.get("destination_city") || "";
  const date = searchParams.get("date") || "";
  const time = searchParams.get("time") || "";

  const convertTo24Hour = (timeStr: string | null) => {
    if (!timeStr) return null;
    const [time, modifier] = timeStr.split(" ");
    let [hours, minutes] = time.split(":").map(Number);
    if (modifier) {
      if (modifier.toUpperCase() === "PM" && hours < 12) hours += 12;
      if (modifier.toUpperCase() === "AM" && hours === 12) hours = 0;
    }
    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:00`;
  };

  const dbTime = convertTo24Hour(time);

  let dbDate: string | null = null;
  if (date) {
    const [month, day, year] = date.split("/");
    dbDate = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  }

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("/api/getReservedSeatDetails", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bus_code,
          source_city,
          destination_city,
          date: dbDate,
          trip_time: dbTime,
          sort_column: sortConfig.column,
          sort_direction: sortConfig.direction,
        }),
      });
      const data = await res.json();
      if (data.success) setReservedSeats(data.data);
    };

    if (bus_code && source_city && destination_city && dbDate && dbTime)
      fetchData();
  }, [bus_code, source_city, destination_city, dbDate, dbTime, sortConfig]);

  const toggleDropdownSort = () => setIsOpenSort(!isOpenSort);
  const handleSort = (column: string) =>
    setSortConfig((prev) => ({
      column,
      direction:
        prev.column === column && prev.direction === "asc" ? "desc" : "asc",
    }));

  const totalSeats = reservedSeats.length;
  const checkedSeats = reservedSeats.filter(
    (seat) => seat.travel_status?.toLowerCase() === "checked"
  ).length;

  const waitStations: Record<string, number> = {};
  reservedSeats.forEach((seat) => {
    if (
      seat.travel_status?.toLowerCase() !== "checked" ||
      (seat.travel_status?.toLowerCase() === "checked" && seat.bording_station)
    ) {
      const key = seat.bording_station.slice(0, 2).toUpperCase();
      waitStations[key] = (waitStations[key] || 0) + 1;
    }
  });
  const firstStations = Object.entries(waitStations).slice(0, 5);

  return (
    <div
      className={`px-4 ${
        status.setting?.theme === "light" ? "bg-white" : "bg-gray-600"
      }`}
    >
      <div className="mt-25">
        <NavigateToInst
          sourceCity={getCityName(source_city, status.setting?.lang)}
          destinationCity={getCityName(destination_city, status.setting?.lang)}
        />
      </div>

      {/* Sort & header */}
      <div
        className={`sticky top-43 md:top-10 ${
          status.setting?.theme === "light" ? "bg-gray-50" : "bg-gray-600"
        } z-30 pt-3 md:pt-0`}
      >
        <div className="flex justify-center px-4">
          <div className="w-full lg:w-[920px] space-y-3">
            <div className="flex justify-end items-center w-full">
              <SortDropdown
                isOpenSort={isOpenSort}
                toggleDropdownSort={toggleDropdownSort}
                handleSort={handleSort}
                sortConfig={sortConfig}
              />
            </div>
            <div className="flex justify-end">
              <div className="flex justify-center items-center space-x-3">
                <p>
                  {checkedSeats}/{totalSeats}
                </p>
                {firstStations.map(([station, count], idx) => (
                  <p key={idx}>
                    {count}/{station}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Seat table */}
      <div className="w-full">
        <div className="flex justify-center">
          <div className="py-2 space-y-2 overflow-x-auto">
            {/**header */}
            <SeatTableHeader />
            <div
              className={`scrollable-hiden w-full md:h-[320px] overflow-y-auto ${
                status.setting?.theme === "light" ? "bg-white" : "bg-gray-900"
              }`}
            >
              {reservedSeats.length === 0 ? (
                <p className="text-center py-4">
                  {status.setting?.lang === "en"
                    ? "No reserved seats found."
                    : "የተያዘ ወንበር የለም።"}
                </p>
              ) : (
                reservedSeats.map((seat, index) => (
                  <SeatTableRow
                    key={index}
                    seat={seat}
                    index={index}
                    hoveredIndex={hoveredIndex}
                    setHoveredIndex={setHoveredIndex}
                    status={status}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
