// src/hooks/useFiltering.ts
import { useState } from "react";

export default function useFiltering() {
  const [filterCitySource, setFilterCitySource] = useState("");
  const [filterCityDestination, setFilterCityDestination] = useState("");
  const [filterStart, setFilterStart] = useState<string>("");
  const [filterEnd, setFilterEnd] = useState<string>("");

  const handelFilterStart = (value: string) => {
  setFilterStart(value);
};

  const handelFilterEnd = (value: string) => {
  setFilterEnd(value);
};

  return {
    filterCitySource,
    setFilterCitySource,
    filterCityDestination,
    setFilterCityDestination,
    filterStart,
    setFilterStart,
    filterEnd,
    setFilterEnd,
    handelFilterStart,
    handelFilterEnd,
  };
}
