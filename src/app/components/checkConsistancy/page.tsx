"use client";
import React, { useState } from "react";
import { useGlobalState } from "@/app/globalContext/GlobalState";

import useUserMenu from "@/app/components/commonHooks/menu/useUserMenu";
import MenuToggleButton from "@/app/components/commonHooks/menu/MenuToggleButton";
import SideMenu from "@/app/components/commonHooks/menu/SideMenu";
import DropdownSelector from "./DropdownSelector";
import ResultsTable from "./ResultsTable";

export default function CheckConflict() {
  const { status } = useGlobalState();
  const { menuVisible, setMenuVisible } = useUserMenu();

  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const [error, setError] = useState("");
  const [selectedCheck, setSelectedCheck] = useState("driverConflicts");

  const runConsistencyCheck = async () => {
    setLoading(true);
    setError("");
    setResults([]);

    try {
      const res = await fetch("/api/ConsistancyChecker", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: selectedCheck }),
      });

      if (!res.ok) {
        throw new Error("Failed to fetch consistency data");
      }

      const data = await res.json();

      if (data.success) {
        setResults(Array.isArray(data.data) ? data.data : []);
      } else {
        setError(data.error || "Unknown error");
      }
    } catch (err: any) {
      setError(err.message || "Error running consistency check");
    } finally {
      setLoading(false);
    }
  };

  const checkOptions = [
    {
      value: "driverConflicts",
      label: status.setting?.lang === "en" ? "Driver Conflicts" : "የሹፌር አለመጣጣም",
    },
    {
      value: "supportiveConflicts",
      label:
        status.setting?.lang === "en"
          ? "Bus Conductor Conflicts"
          : "የአውቶብስ ረዳት አለመጣጣም",
    },
    {
      value: "busTimeConflicts",
      label:
        status.setting?.lang === "en"
          ? "Bus Travel Time Conflicts"
          : "የአውቶብስ የጉዞ ሰአት አለመጣጣም",
    },
    {
      value: "driverLicenseDup",
      label:
        status.setting?.lang === "en"
          ? "Duplicate Driver License"
          : "የተደገመ መንጃ ፈቃድ",
    },
    {
      value: "nationalIDDup",
      label:
        status.setting?.lang === "en"
          ? "Duplicate National ID"
          : "የተደገመ ቤሄራዊ ኮድ",
    },
    {
      value: "assignBeforeHire",
      label:
        status.setting?.lang === "en"
          ? "Staff Assigned Before Hire"
          : "ባለሞያ ከተቀጠረበት ቀን በፊት ተመድቧል",
    },
    {
      value: "busSeatMismatch",
      label:
        status.setting?.lang === "en"
          ? "Bus Seat Count Mismatch"
          : "የአውቶብስ ቁጥር አለመጣጣም",
    },
    {
      value: "busDupPlateCode",
      label:
        status.setting?.lang === "en"
          ? "Duplicate Bus Plate/Code"
          : "የተደገመ የአውቶብስ ታርጋ/የጎን ቁጥር",
    },
  ];

  return (
    <div className="p-4">
      <MenuToggleButton
        menuVisible={menuVisible}
        setMenuVisible={setMenuVisible}
      />
      <SideMenu menuVisible={menuVisible} count={17} />

      {/* Top title */}
      <div
        className={`fixed top-0 left-0 w-full flex justify-center z-40 pt-27 pb-4 ${
          status.setting?.theme === "light" ? "bg-white" : "bg-black"
        }`}
      >
        <p className="text-lg sm:text-2xl font-semibold">
          {status.setting?.lang === "en"
            ? "Check Data Consistency"
            : "የመረጃ አለመጣጠም ይመልከቱ"}
        </p>
      </div>

      {/* Selector + Button */}
      <div className="mt-25 flex justify-center items-center gap-2">
        <DropdownSelector
          options={checkOptions}
          value={selectedCheck}
          onChange={setSelectedCheck}
          status={status}
        />

        <button
          onClick={runConsistencyCheck}
          className="bg-[#3c55f4c4] hover:bg-[#3c55f4aa] cursor-pointer text-white px-4 py-1 rounded-md"
        >
          {loading
            ? status.setting?.lang === "en"
              ? "Checking..."
              : "በመመልከት ላይ..."
            : status.setting?.lang === "en"
              ? "Run Check"
              : "ምልከታ ያሩጡ"}
        </button>
      </div>

      {/* Results */}
      <div className="mt-6 max-h-[350px] text-center overflow-auto">
        {error && <p className="text-red-600">{error}</p>}

        <ResultsTable results={results} status={status} />

        {results.length === 0 && !error && !loading && (
          <p className="text-gray-500 mt-2 border-1 p-4">
            {status.setting?.lang === "en"
              ? "No conflicts detected yet."
              : "አሁን ምንም አይነት አለመጣታም አልተገኘም።"}
          </p>
        )}
      </div>
    </div>
  );
}
