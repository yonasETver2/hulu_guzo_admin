"use client";
import { useEffect, useState } from "react";

export function useBusList(initialSortCol = "bus_code", initialSortDir = "asc") {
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
      if (data.success) setBusList(data.data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchBusList();
  }, [sortColumn, sortDirection]);

  return { busList, sortColumn, sortDirection, setSortColumn, setSortDirection };
}
