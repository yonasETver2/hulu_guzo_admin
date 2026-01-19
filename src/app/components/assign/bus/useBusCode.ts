import { useEffect, useState } from "react";

interface Bus {
  bus_id: number | string;
  bus_code: string;
}

interface BusOption {
  value: number | string;
  label: string;
}

export function useBusCode() {
  const [busCodeList, setBusCodeList] = useState<BusOption[]>([]);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/getBusCode");
      const data: Bus[] = await res.json();

      setBusCodeList(
        data.map((bus) => ({ value: bus.bus_id, label: bus.bus_code }))
      );
    }

    load();
  }, []);

  return busCodeList;
}
