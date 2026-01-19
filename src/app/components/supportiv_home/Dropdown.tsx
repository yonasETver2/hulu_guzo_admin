import React, { useState } from "react";
import { useGlobalState } from "@/app/globalContext/GlobalState";

type Props = {
  label: string;
  options: string[];
  selected: string;
  onSelect: (val: string) => void;
};

export default function Dropdown({
  label,
  options,
  selected,
  onSelect,
}: Props) {
  const { status } = useGlobalState();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative w-full">
      <div
        onClick={() => setOpen(!open)}
        className={`flex justify-between items-center border border-gray-300 rounded-xl px-3 py-0.5 ${
          status.setting?.theme === "light" ? "bg-gray-50" : "bg-gray-600"
        } cursor-pointer hover:border-blue-400`}
      >
        <span>{selected || label}</span>
        <svg
          className={`w-4 h-4 transform transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      {open && (
        <div
          className={`absolute z-10 mt-1 w-full ${
            status.setting?.theme === "light" ? "bg-gray-50" : "bg-gray-600"
          } border border-gray-300 rounded-xl shadow-md max-h-48 overflow-y-auto`}
        >
          {options.map((option) => (
            <div
              key={option}
              onClick={() => {
                onSelect(option);
                setOpen(false);
              }}
              className={`px-3 py-2 ${
                status.setting?.theme === "light"
                  ? "hover:bg-[#f0f4ff]"
                  : "hover:bg-[#a3b6fa]"
              } cursor-pointer`}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
