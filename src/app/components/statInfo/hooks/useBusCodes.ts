"use client";
import { useState, useEffect } from "react";

export default function useBusCodes() {
  const [allBusOptions, setAllBusOptions] = useState<string[]>([]);
  const [filteredBusOptions, setFilteredBusOptions] = useState<string[]>([]);
  const [busCodes, setBusCodes] = useState<string[]>(() => {
    if (typeof window !== "undefined") {
      const saved = sessionStorage.getItem("stats_busCodes");
      return saved ? JSON.parse(saved) : ["ALL"];
    }
    return ["ALL"];
  });

  const [showBusDropdown, setShowBusDropdown] = useState(false);
  const [busSearch, setBusSearch] = useState(
    typeof window !== "undefined"
      ? sessionStorage.getItem("stats_busSearch") || ""
      : ""
  );
  const [loadingBusCodes, setLoadingBusCodes] = useState(true);

  // CLOSE ON OUTSIDE CLICK
  useEffect(() => {
    const handler = (e: any) => {
      if (!e.target.closest(".bus-dropdown-wrapper")) {
        setShowBusDropdown(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // LOAD BUS CODES
  useEffect(() => {
    async function loadBusCodes() {
      try {
        setLoadingBusCodes(true);
        const res = await fetch("/api/getBusCode");
        const data = await res.json();

        const codes = data.map((b: any) => b.bus_code);

        setAllBusOptions(codes);
        setFilteredBusOptions(codes);

        const saved = sessionStorage.getItem("stats_busCodes");

        if (saved) {
          const savedCodes = JSON.parse(saved);

          const cleaned = savedCodes.filter(
            (b: string) => b === "ALL" || codes.includes(b)
          );

          setBusCodes(cleaned.length ? cleaned : ["ALL"]);
        } else {
          setBusCodes(["ALL", ...codes]);
        }
      } catch (err) {
        console.error("Failed to load bus codes:", err);
      } finally {
        setLoadingBusCodes(false);
      }
    }
    loadBusCodes();
  }, []);

  // SAVE TO SESSION
  useEffect(() => {
    sessionStorage.setItem("stats_busCodes", JSON.stringify(busCodes));
  }, [busCodes]);

  // SEARCH
  const handleSearchBus = (e: any) => {
    const term = e.target.value;
    setBusSearch(term);
    sessionStorage.setItem("stats_busSearch", term);

    const filtered = allBusOptions.filter((x) =>
      x.toLowerCase().includes(term.toLowerCase())
    );
    setFilteredBusOptions(filtered);
  };

  // SELECT BUS
  const handleBusCheck = (code: string) => {
    if (code === "ALL") {
      if (busCodes.includes("ALL")) {
        setBusCodes([]);
      } else {
        const all = ["ALL", ...allBusOptions];
        setBusCodes(all);
        sessionStorage.setItem("stats_busCodes", JSON.stringify(all));
      }
      return;
    }

    let updated = busCodes.includes(code)
      ? busCodes.filter((b) => b !== code)
      : [...busCodes, code];

    updated = updated.filter((b) => b !== "ALL");

    if (updated.length === allBusOptions.length) {
      updated = ["ALL", ...updated];
    }

    setBusCodes(updated);
    sessionStorage.setItem("stats_busCodes", JSON.stringify(updated));
  };

  return {
    allBusOptions,
    filteredBusOptions,
    busCodes,
    showBusDropdown,
    busSearch,
    loadingBusCodes,

    setShowBusDropdown,
    handleSearchBus,
    handleBusCheck,
  };
}
