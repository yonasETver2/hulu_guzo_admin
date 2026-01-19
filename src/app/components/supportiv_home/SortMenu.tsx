
// ---------------------------
// components/supportive/SortMenu.tsx
// ---------------------------
import React from "react";
import Image from "next/image";
import { useGlobalState } from "@/app/globalContext/GlobalState";

type SortMenuProps = {
  isOpen: boolean;
  toggle: () => void;
  sortConfig: { column: string; direction: string };
  onSort: (column: string) => void;
};

export default function SortMenu({ isOpen, toggle, sortConfig, onSort }: SortMenuProps) {
  const { status } = useGlobalState();
  const items = [
    { label: status.setting?.lang === "en" ? "Seat Number" : "የወንበር ቁጥር", column: "seat_number" },
    { label: status.setting?.lang === "en" ? "Passenger " : "ተጓዥ", column: "full_name" },
    { label: status.setting?.lang === "en" ? "Travel Status" : "የጉዞ ሁኔታ", column: "travel_status" },
    { label: status.setting?.lang === "en" ? "Boarding" : "ጣቢያ", column: "bording_station" },
  ];

  return (
    <div className="relative">
      <div className={`flex justify-between items-center border border-gray-400 px-2 pr-3 rounded-md w-40 ${status.setting?.theme === "light" ? "bg-gray-50" : "bg-gray-700"}`}>
        <p>{status.setting?.lang === "en" ? "Sort" : "ደርዝ"}</p>
        <Image onClick={toggle} className={`transition-transform duration-200 ${isOpen ? "rotate-270" : "rotate-90"} cursor-pointer`} src="/assets/icons/arrow_right.png" width={8} height={8} alt="arrow" />
      </div>

      {isOpen && (
        <div className={`absolute z-40 w-40 p-2 mt-2 border border-gray-400 rounded-md ${status.setting?.theme === "light" ? "bg-gray-50" : "bg-gray-600"} shadow-md`}>
          {items.map(({ label, column }) => (
            <div key={column} onClick={() => onSort(column)} className={`flex justify-between p-2 cursor-pointer ${status.setting?.theme === "light" ? "hover:bg-[#f0f4ff]" : "hover:bg-[#a3b6fa]"}`}>
              <p>{label}</p>
              <span className="font-bold">
                {sortConfig.column === column ? (sortConfig.direction === "asc" ? <span className="text-blue-500 text-xl"> ↓ </span> : <span className="text-blue-500 text-xl">↑</span>) : "↕"}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

