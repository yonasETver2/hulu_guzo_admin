import { useEffect, useState } from "react";

export type SupportiveOption = {
  value: number;
  label: string;
};

type SupportiveAPIResponse = {
  supportive_id: number | string;
  eng_name: string;
  amh_name: string;
};

export function useSupportiveStaff(lang: string): SupportiveOption[] {
  const [list, setList] = useState<SupportiveOption[]>([]);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/getSupportiveStaff");
      const data: SupportiveAPIResponse[] = await res.json();

      setList(
        data.map((d) => ({
          value: Number(d.supportive_id),
          label: lang === "en" ? d.eng_name : d.amh_name,
        }))
      );
    }

    load();
  }, [lang]);

  return list;
}
