import { useEffect, useState } from "react";

// Type for driver data from API
interface Driver {
  driver_id: number | string;
  eng_name: string;
  amh_name: string;
}

// Type for the select option
interface DriverOption {
  value: number | string;
  label: string;
}

export function useDriver(lang: string) {
  const [list, setList] = useState<DriverOption[]>([]);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/getDriver");
      const data: Driver[] = await res.json();

      setList(
        data.map((d: Driver) => ({
          value: d.driver_id,
          label: lang === "en" ? d.eng_name : d.amh_name,
        }))
      );
    }

    load();
  }, [lang]);

  return list;
}
