import { useEffect, useState } from "react";

interface Condactor {
  supportive_id: string;
  first_name: string;
  middel_name: string;
  last_name: string;
  first_name_amh: string;
  middel_name_amh: string;
  last_name_amh: string;
  sex: string;
  national_id?: string;
  date_of_hired: string | Date;
}

export default function useCondactorFetch(providerId: string | number) {
 const [condactorList, setCondactorList] = useState<Condactor[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sortCol, setSortCol] = useState("id");
  const [sortDir, setSortDir] = useState("asc");
  const [sortDirections, setSortDirections] = useState<
    Record<string, "asc" | "desc">
  >({});

  const fetchCondactor = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/getSupportiveStaffInfo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provider_id: providerId,
          sort_col: sortCol,
          sort_dir: sortDir,
        }),
      });

      const data = await res.json();
      if (data.success) setCondactorList(data.data || []);
      else setError(data.message);
    } catch (err) {
      setError("Error fetching condactors");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCondactor();
  }, [providerId, sortCol, sortDir]);

  const handleSortClick = (sortItem: { key: string }, index: number) => {
    const newDir = sortDirections[sortItem.key] === "asc" ? "desc" : "asc";
    setSortDirections((prev) => ({ ...prev, [sortItem.key]: newDir }));
    setSortCol(sortItem.key);
    setSortDir(newDir);
  };

  return {
    condactorList,
    loading,
    error,
    sortCol,
    sortDir,
    sortDirections,
    handleSortClick,
    setCondactorList,
  };
}
