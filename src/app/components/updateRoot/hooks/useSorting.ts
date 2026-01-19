// src/hooks/useSorting.ts
import { useEffect, useState } from "react";
import { useGlobalState } from "@/app/globalContext/GlobalState";

type SortKey = "busCode" | "from" | "to" | "date";

interface SortItem {
  key: SortKey;
  list: string;
}




export default function useSorting(
  fetchData: (...args: any[]) => Promise<void>
) {
  const { status } = useGlobalState();

  const [sortColumn, setSortColumn] = useState("bus_code");
  const [sortIndex, setSortIndex] = useState(7);
  const [sortDirection, setSortDirection] = useState("asc");

  const [sortDirections, setSortDirections] = useState<
    Record<SortKey, "asc" | "desc">
  >({
    busCode: "asc",
    from: "asc",
    to: "asc",
    date: "asc",
  });

  const sort: SortItem[] =
    status.setting?.lang === "en"
      ? [
          { key: "busCode", list: "Bus Code" },
          { key: "from", list: "Source City" },
          { key: "to", list: "Destination C" },
          { key: "date", list: "Date" },
        ]
      : [
          { key: "busCode", list: "የአቶቢስ ቁጥር" },
          { key: "from", list: "መነሻ ከተማ" },
          { key: "to", list: "መዳረሻ ከተማ" },
          { key: "date", list: "ቀን" },
        ];

  const handelSortFilterPara = async ({
    index = 0,
    sortDirection = "asc",
    filtCitySource = "",
    filtCityDest = "",
    filtStartDate = null,
    filtEndDate = null,
  }: any = {}) => {
    let column = "bus_code";
    if (index === 1)
      column =
        status.setting?.lang === "en" ? "source_city" : "source_city_amh";
    else if (index === 2)
      column =
        status.setting?.lang === "en"
          ? "destination_city"
          : "destination_city_amh";
    else if (index === 3) column = "date_assign";

    setSortColumn(column);
    setSortDirection(sortDirection);

    // fetch immediately
    await fetchData(
      column,
      sortDirection,
      filtStartDate,
      filtEndDate,
      filtCitySource,
      filtCityDest
    );
  };

 const handleSortClick = (sortItem: SortItem, index: number) => {
  const newDirection =
    sortDirections[sortItem.key] === "asc" ? "desc" : "asc";

  setSortIndex(index);

  setSortDirections((prev) => ({
    ...prev,
    [sortItem.key]: newDirection,
  }));

  handelSortFilterPara({
    index,
    sortDirection: newDirection,
  });
};


  return {
    sort,
    sortColumn,
    setSortColumn,
    sortIndex,
    setSortIndex,
    sortDirection,
    setSortDirection,
    sortDirections,
    setSortDirections,
    handleSortClick,
    handelSortFilterPara,
  };
}
