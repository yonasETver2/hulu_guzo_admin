"use client";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useGlobalState } from "@/app/globalContext/GlobalState";

import Header from "./Header";
import BusInfo from "./BusInfo";
import PassengerList from "./PassengerList";

type SortKey = "Name" | "Tiket" | "Seat" | "ስም" | "ቲኬት" | "ወንበር";

interface Passenger {
  full_name: string;
  tiket_number: string;
  seat_number: string;
  tiketed_date: string;
  payment_type: string;
  tiket_optained_at: string;
  travel_status: string;
  payer_full_name: string;
  pay_account: string;
}

const columnMap = {
  Name: "full_name",
  Tiket: "tiket_number",
  Seat: "seat_number",
  ስም: "full_name",
  ቲኬት: "tiket_number",
  ወንበር: "seat_number",
};

export default function PassengerP() {
  const { status } = useGlobalState();
  const searchParams = useSearchParams();

  const busCode = searchParams.get("bus_code");
  const sourceCity = searchParams.get("source_city");
  const destinationCity = searchParams.get("destination_city");
  const sourceCityAmh = searchParams.get("source_city_amh");
  const destinationCityAmh = searchParams.get("destination_city_amh");
  const travelDate = searchParams.get("travel_date");
  const travelTime = searchParams.get("travel_time");

  const [passengers, setPassengers] = useState<Passenger[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isOpenSort, setIsOpenSort] = useState(false);
  const [sortDirections, setSortDirections] = useState<
    Record<keyof typeof columnMap, "asc" | "desc">
  >({
    Name: "asc",
    Tiket: "asc",
    Seat: "asc",
    ስም: "asc",
    ቲኬት: "asc",
    ወንበር: "asc",
  });

  const [sortIndex, setSortIndex] = useState(7);
  const [isInfo, setIsInfo] = useState<number | null>(null);
  const [isCross, setIsCross] = useState(false);
  const [isVisibleInfo, setIsVisibleInfo] = useState<number | null>(null);

  const formattedDate = travelDate
    ? new Date(travelDate).toISOString().split("T")[0]
    : null;
  const formattedTime = travelTime
    ? decodeURIComponent(travelTime).trim()
    : null;

  const fetchPassengers = async (
    sortOption: keyof typeof columnMap = "Name",
    sortDirection: "asc" | "desc" = "asc",
  ) => {
    if (
      !busCode ||
      !sourceCity ||
      !destinationCity ||
      !formattedDate ||
      !formattedTime
    )
      return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/getBusTravelInfo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bus_code: busCode,
          source_city: sourceCity,
          destination_city: destinationCity,
          date: formattedDate,
          time: formattedTime,
          sort_column: columnMap[sortOption], // ✅ now TypeScript is happy
          sort_direction: sortDirection.toUpperCase(),
        }),
      });

      const data = await res.json();
      if (!res.ok) setError(data.error || "Failed to fetch passengers");
      else setPassengers(data.data || []);
    } catch (err) {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  const handleSort = (option: keyof typeof columnMap, index: number) => {
    const newDirection = sortDirections[option] === "asc" ? "desc" : "asc";
    setSortIndex(index);
    setSortDirections((prev) => ({ ...prev, [option]: newDirection }));
    setIsOpenSort(false);
    fetchPassengers(option, newDirection);
  };

  const sortOptions: SortKey[] =
    status.setting?.lang === "en"
      ? ["Name", "Tiket", "Seat"]
      : ["ስም", "ቲኬት", "ወንበር"];

  useEffect(() => {
    fetchPassengers();
  }, [busCode, sourceCity, destinationCity, formattedDate, formattedTime]);

  return (
    <div className="px-4">
      <Header
        status={status}
        isOpenSort={isOpenSort}
        toggleDropdownSort={() => setIsOpenSort(!isOpenSort)}
        sortOptions={sortOptions}
        sortIndex={sortIndex}
        sortDirections={sortDirections}
        handleSort={handleSort}
      />

      <BusInfo
        status={status}
        busCode={busCode}
        sourceCity={sourceCity}
        destinationCity={destinationCity}
        sourceCityAmh={sourceCityAmh}
        destinationCityAmh={destinationCityAmh}
      />

      <PassengerList
        status={status}
        passengers={passengers}
        isInfo={isInfo}
        setIsInfo={setIsInfo}
        isVisibleInfo={isVisibleInfo}
        setIsVisibleInfo={setIsVisibleInfo}
        isCross={isCross}
        setIsCross={setIsCross}
        setPassengers={setPassengers}
        busCode={busCode}
      />
    </div>
  );
}
