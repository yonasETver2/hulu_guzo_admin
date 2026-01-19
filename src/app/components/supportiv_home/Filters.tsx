
// ---------------------------
// components/supportive/Filters.tsx
// ---------------------------
import React from "react";
import { useGlobalState } from "@/app/globalContext/GlobalState";

type FilterItem = {
  option: string;
  bedType?: { Checked: string }[];
  noBed?: { setaId: string }[];
};

type Props = {
  isOpen: boolean;
  toggleOpen: () => void;
  filterItems: FilterItem[];
  filtersExtra: { Checked: string; station: string };
  onClear: () => void;
  onChange: (key: string, value: string) => void;
};

export default function Filters({ isOpen, toggleOpen, filterItems, filtersExtra, onClear, onChange }: Props) {
  const { status } = useGlobalState();

  if (!isOpen) return null;

  return (
    <div className={`absolute z-40 w-40 p-2 mt-2 border border-gray-400 rounded-md ${status.setting?.theme === "light" ? "bg-white" : "bg-gray-600"} shadow-md`}>
      <div className="flex justify-end">
        <button onClick={onClear} className="ml-2 px-2 py-0.5 bg-red-500 text-white rounded hover:bg-red-700 cursor-pointer text-sm">{status.setting?.lang === "en" ? "Clear" : "ማፅዳት"}</button>
      </div>

      {filterItems.map((filterItem, index) => (
        <div key={index} className={`flex justify-between p-2 hover:border-l-4 hover:border-[#5376f6] ${status.setting?.theme === "light" ? "hover:bg-[#f0f4ff]" : "hover:bg-[#a3b6fa]"} cursor-pointer`}>
          <div>
            <p className="text-[14px]">{filterItem.option}</p>
            <div className="flex space-x-2 justify-center">
              {index === 0 && filterItem.bedType?.map((item, i) => (
                <div key={i} className="text-center">
                  <input type="radio" name="checkIn" checked={filtersExtra.Checked?.toLowerCase() === item.Checked?.toLowerCase()} onChange={() => onChange("Checked", item.Checked.toLowerCase())} className="cursor-pointer" />
                  {item.Checked ? item.Checked.charAt(0).toUpperCase() + item.Checked.slice(1, 3).toUpperCase() : ""}
                </div>
              ))}

              {index === 1 && filterItem.noBed?.map((item, i) => (
                <div key={i} className="text-center">
                  <input type="radio" name="station" checked={filtersExtra.station === item.setaId} onChange={() => onChange("station", item.setaId)} className="cursor-pointer" />
                  <p className="-mt-2 text-[10px]">{item.setaId ? item.setaId.charAt(0).toUpperCase() + item.setaId.slice(1, 3).toUpperCase() : ""}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

