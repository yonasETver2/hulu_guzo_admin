// src/hooks/useBusList.ts
import { useEffect, useState } from "react";

export default function useBusList({
  sortColumn,
  sortDirection,
  filterStart,
  filterEnd,
  filterCitySource,
  filterCityDestination,
}: {
  sortColumn: string;
  sortDirection: string;
  filterStart: string;
  filterEnd: string;
  filterCitySource: string;
  filterCityDestination: string;
}) {
  const [busList, setBusList] = useState<any[]>([]);

  const fetchData = async (
    column = sortColumn,
    direction = sortDirection,
    startDate = filterStart,
    endDate = filterEnd,
    sourceCity = filterCitySource,
    destinationCity = filterCityDestination
  ) => {
    try {
      const res = await fetch("/api/listForUpdate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          startDate,
          endDate,
          sortColumn: column,
          sortDirection: direction,
          sourceCity,
          destinationCity,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setBusList(data.data);
      } else {
        setBusList([]);
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setBusList([]);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sortColumn, sortDirection, filterStart, filterEnd, filterCitySource, filterCityDestination]);

  return { busList, setBusList, fetchData };
}
