// ---------------------------
// hooks/useSupportive.ts
// ---------------------------
import { useEffect, useState } from "react";
import { CONST } from "../../../tools/constants";

export function useSupportive(session: any, status: any) {
  const [isOpenFilter, setIsOpenFilter] = useState(false);
  const [isQr, setIsQr] = useState(false);
  const [checkInOptions, setCheckInOptions] = useState<string[]>([]);
  const [stationOptions, setStationOptions] = useState<string[]>([]);
  const [showScanner, setShowScanner] = useState(false);
  const [lastScanned, setLastScanned] = useState<string | null>(null);
  const [ticketMessage, setTicketMessage] = useState<string | null>(null);
  const [isOpenSort, setIsOpenSort] = useState(false);
  const [manualTicket, setManualTicket] = useState("");
  const [manualLoading, setManualLoading] = useState(false);
  const [sortConfig, setSortConfig] = useState({
    column: "seat_number",
    direction: "asc",
  });
  const [reservedSeats, setReservedSeats] = useState<any[]>([]);

  const [filtersExtra, setFiltersExtra] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = sessionStorage.getItem("filtersExtra");
      return saved ? JSON.parse(saved) : { Checked: "", station: "" };
    }
    return { Checked: "", station: "" };
  });

  const [filters, setFilters] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = sessionStorage.getItem("filters");
      return saved
        ? JSON.parse(saved)
        : {
            bus_code: "",
            source_city: "",
            destination_city: "",
            date: "",
            time: "",
          };
    }
    return {
      bus_code: "",
      source_city: "",
      destination_city: "",
      date: "",
      time: "",
    };
  });

  const [busCodes, setBusCodes] = useState<string[]>([]);
  const [sourceCities, setSourceCities] = useState<string[]>([]);
  const [destinationCities, setDestinationCities] = useState<string[]>([]);
  const [dates, setDates] = useState<string[]>([]);
  const [times, setTimes] = useState<string[]>([]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      sessionStorage.setItem("filters", JSON.stringify(filters));
    }
  }, [filters]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      sessionStorage.setItem("filtersExtra", JSON.stringify(filtersExtra));
    }
  }, [filtersExtra]);

  // fetch trips
  useEffect(() => {
    const providerID = CONST.transporterID.id;
    const fetchBusTrips = async () => {
      try {
        const response = await fetch("/api/getBusTrips", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ provider_id: providerID }),
        });
        const data = await response.json();
        if (data.success && data.data?.length) {
          const trips = data.data;
          const unique = (key: string) =>
            [
              ...new Set(trips.map((trip: any) => trip[key]).filter(Boolean)),
            ] as string[]; // <-- assert as string[]

          setBusCodes(unique("bus_code"));
          setSourceCities(unique("source_city"));
          setDestinationCities(unique("destination_city"));
          setDates(
            unique("date").map((d: string) =>
              new Date(d).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })
            )
          );
          setTimes(
            unique("time").map((t: string) => {
              const [h, m] = t.split(":");
              const date = new Date();
              date.setHours(Number(h), Number(m));
              return date.toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "2-digit",
                hour12: true,
              });
            })
          );
        }
      } catch (error) {
        console.error("Error fetching bus trips:", error);
      }
    };

    fetchBusTrips();
  }, []);

  return {
    isOpenFilter,
    setIsOpenFilter,
    isQr,
    setIsQr,
    checkInOptions,
    setCheckInOptions,
    stationOptions,
    setStationOptions,
    showScanner,
    setShowScanner,
    lastScanned,
    setLastScanned,
    ticketMessage,
    setTicketMessage,
    isOpenSort,
    setIsOpenSort,
    manualTicket,
    setManualTicket,
    manualLoading,
    setManualLoading,
    sortConfig,
    setSortConfig,
    reservedSeats,
    setReservedSeats,
    filtersExtra,
    setFiltersExtra,
    filters,
    setFilters,
    busCodes,
    sourceCities,
    destinationCities,
    dates,
    times,
  };
}
