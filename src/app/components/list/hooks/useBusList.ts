"use client";
import { useEffect, useState } from "react";

export function useBusList(
  initialSortCol = "bus_code",
  initialSortDir = "asc",
) {
  const [busList, setBusList] = useState<any[]>([]);
  const [sortColumn, setSortColumn] = useState(initialSortCol);
  const [sortDirection, setSortDirection] = useState(initialSortDir);

  const fetchBusList = async (col = sortColumn, dir = sortDirection) => {
    try {
      const res = await fetch("/api/listBusAssigned", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sortColumn: col, sortDirection: dir }),
      });
      const data = await res.json();
   
      if (data.success && data.data && data.data.rows) {
        setBusList(data.data.rows); // Set busList to the rows array inside the response data
      } else {
        console.error("No bus assignments found in the response data.");
      }
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  // Fetch bus list data on initial load or when sort changes
  useEffect(() => {
    fetchBusList();
  }, [sortColumn, sortDirection]); // Re-fetch data when sort column or direction changes

  return {
    busList,
    sortColumn,
    sortDirection,
    setSortColumn,
    setSortDirection,
  };
}
