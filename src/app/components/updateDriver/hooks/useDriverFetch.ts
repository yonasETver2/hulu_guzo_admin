// /components/updateDriver/useDriverFetch.ts
import { number } from "framer-motion";
import { useEffect, useState } from "react";

interface Driver {
  driver_id: string;
  first_name: string;
  middel_name: string;
  last_name: string;
  first_name_amh: string;
  middel_name_amh: string;
  last_name_amh: string;
  sex: string;
  date_of_hired: string | Date;
  driver_licence: string | number;
  national_id?: string;
}
export default function useDriverFetch(providerId: string | number) {
  const [driverList, setDriverList] = useState<Driver[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sortCol, setSortCol] = useState("id");
  const [sortDir, setSortDir] = useState("asc");
  const [sortDirections, setSortDirections] = useState<
    Record<string, "asc" | "desc">
  >({});

  const fetchDrivers = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/getDriverInfo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provider_id: providerId,
          sort_col: sortCol,
          sort_dir: sortDir,
        }),
      });

      const data = await res.json();
      if (data.success) setDriverList(data.data || []);
      else setError(data.message);
    } catch (err) {
      setError("Error fetching drivers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDrivers();
  }, [providerId, sortCol, sortDir]);

  const handleSortClick = (sortItem: { key: string }, index: number) => {
    const newDir = sortDirections[sortItem.key] === "asc" ? "desc" : "asc";
    setSortDirections((prev) => ({ ...prev, [sortItem.key]: newDir }));
    setSortCol(sortItem.key);
    setSortDir(newDir);
  };

  return {
    driverList,
    loading,
    error,
    sortCol,
    sortDir,
    sortDirections,
    handleSortClick,
    setDriverList,
  };
}
