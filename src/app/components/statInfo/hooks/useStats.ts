"use client";
import { useState } from "react";
import { CONST } from "@/tools/constants";

export default function useStats() {
  const providerId = CONST.transporterID.id;

  const [stats, setStats] = useState({
    monthlyTrips: [],
    monthlyRevenue: [],
    paymentTypes: [],
    topCities: [],
    seatUtilization: [],
  });

  const loadStats = async (
    fromDate: string,
    toDate: string,
    busCodes: string[],
  ) => {
    try {
      const busParam = busCodes.includes("ALL") ? "" : busCodes.join(",");

      const res = await fetch(
        `/api/stats/${providerId}/stats?from=${fromDate}&to=${toDate}&bus=${busParam}`,
      );

      if (!res.ok) throw new Error("Failed to fetch stats");

      const data = await res.json();
      if (data.success) setStats(data);
    } catch (err) {
      console.error(err);
    }
  };

  return { stats, loadStats };
}
