"use client";

import { useEffect, useState, Dispatch, SetStateAction } from "react";
import BusDropdown from "./BusDropdown";

interface FiltersPanelProps {
  status: {
    setting?: {
      lang?: "en" | string;
      theme?: "light" | string;
    };
  };
  fromDate: string;
  toDate: string;
  setFromDate: Dispatch<SetStateAction<string>>;
  setToDate: Dispatch<SetStateAction<string>>;
  bus: {
    busCodes: string[];
    showBusDropdown: boolean;
    setShowBusDropdown: (v: boolean) => void;
    busSearch: string;
    loadingBusCodes: boolean;
    filteredBusOptions: string[];
    handleSearchBus: (e: React.ChangeEvent<HTMLInputElement>) => void;
    handleBusCheck: (code: string) => void;
  };
  exportTools: {
    exportExcel: () => void;
    exportPDF: () => void;
  };
  loadStats: (from: string, to: string, busCodes: string[]) => void;
}

export default function FiltersPanel({
  status,
  fromDate,
  toDate,
  setFromDate,
  setToDate,
  bus,
  exportTools,
  loadStats,
}: FiltersPanelProps) {
  const [filterOpen, setFilterOpen] = useState(false);

  const handleFilter = () => {
    setFilterOpen(!filterOpen);
    const mediaQuery = window.matchMedia("(min-width: 641px)");
    const handler = (e: any) => {
      if (e.matches) {
        // screen is ABOVE sm
        setFilterOpen(true);
      } else {
      }
    };

    // run once on mount
    handler(mediaQuery);
  };

  const onLoadClick = () => {
    loadStats(fromDate, toDate, bus.busCodes);
    handleFilter();
  };

  //for small screen
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 641px)");

    const handler = (e:any) => {
      if (e.matches) {
        // screen is ABOVE sm
        setFilterOpen(true);
      } else {
        // screen is sm or smaller
        setFilterOpen(false);
      }
    };

    // run once on mount
    handler(mediaQuery);

    // listen for changes
    mediaQuery.addEventListener("change", handler);

    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  return (
    <div
      className={`${
        status.setting?.theme === "light" ? "bg-white" : "bg-gray-600"
      } p-4 rounded shadow w-full mx-auto mb-6 sticky top-16 z-40`}
    >
      <div className="flex justify-end sm:justify-between">
        <p className="hidden sm:block font-bold text-lg mb-3">
          {status.setting?.lang === "en" ? "Filters" : "ማጣሪያ"}
        </p>

        <div className="space-x-2">
          <button
            onClick={exportTools.exportExcel}
            className="cursor-pointer bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700"
          >
            {status.setting?.lang === "en" ? "Export Excel" : "ወደ ኤክሴል ያዘዋውሩ"}
          </button>

          <button
            onClick={exportTools.exportPDF}
            className="cursor-pointer bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700"
          >
            {status.setting?.lang === "en" ? "Export PDF" : "ወደ ፒዲፍ ያዘዋውሩ"}
          </button>
        </div>
      </div>

      {/**floating button for filter */}
      {!filterOpen && (
        <div className="flex justify-end mt-2 sm:hidden">
          <button
            onClick={handleFilter}
            className="bg-blue-600 hover:bg-blue-700 cursor-pointer px-3 rounded-lg text-white"
          >
            {status.setting?.lang === "en" ? "Filter" : "ማጣሪያ"}
          </button>
        </div>
      )}

      {filterOpen && (
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          {/* From Date */}
          <div>
            <label>
              {status.setting?.lang === "en" ? "From Date" : "ቀን ከ"}
            </label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => {
                setFromDate(e.target.value);
                sessionStorage.setItem("stats_fromDate", e.target.value);
              }}
              className="border px-2 py-1 w-full rounded"
            />
          </div>

          {/* To Date */}
          <div>
            <label>
              {status.setting?.lang === "en" ? "To Date" : "ቀን እስከ"}
            </label>
            <input
              type="date"
              value={toDate}
              onChange={(e) => {
                setToDate(e.target.value);
                sessionStorage.setItem("stats_toDate", e.target.value);
              }}
              className="border px-2 py-1 w-full rounded"
            />
          </div>

          {/* Bus Dropdown Component */}
          <BusDropdown status={status} bus={bus} />

          {/* Apply Filters */}
          <div className="flex flex-col justify-center gap-2 pt-2 sm:pt-6">
            <button
              onClick={onLoadClick}
              className="cursor-pointer bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
            >
              {status.setting?.lang === "en" ? "Apply Filters" : "ማጣሪያ ያድርጉ"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
