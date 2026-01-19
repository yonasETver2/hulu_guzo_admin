// BusTypeDropdown.tsx
import Image from "next/image";
import { busCode } from "@/tools/constants";

interface BusTypeDropdownProps {
  selected: "Large Bus" | "Min Bus";
  isOpen: boolean;
  onToggle: () => void;
  onSelect: (value: "Large Bus" | "Min Bus") => void; // <-- match your handler
  theme?: string;
  lang?: string;
}

export default function BusTypeDropdown({
  selected,
  isOpen,
  onToggle,
  onSelect,
  theme,
  lang,
}: BusTypeDropdownProps) {
  return (
    <div>
      <p className="text-[12px]">
        {lang === "en" ? "Bus Type" : "የአውቶቢስ አይነት"}
      </p>

      <div
        className={`flex justify-between items-center border px-2 pr-3 rounded-md 
        w-[200px] text-[14px] cursor-pointer ${
          theme === "light" ? "bg-white" : "bg-gray-900"
        }`}
        onClick={onToggle}
      >
        <p>{selected}</p>
        <Image
          src="/assets/icons/arrow_right.png"
          className={isOpen ? "rotate-270" : "rotate-90"}
          width={8}
          height={8}
          alt="arrow"
        />
      </div>

      {isOpen && (
        <div
          className={`absolute w-[200px] p-2 mt-2 border rounded-md shadow-md z-30 ${
            theme === "light" ? "bg-gray-50" : "bg-gray-600"
          }`}
        >
          {busCode.map((b, i) => (
            <p
              key={i}
              onClick={() => {
                if (b.option === "Large Bus" || b.option === "Min Bus") {
                  onSelect(b.option);
                }
              }}
              className="p-2 hover:bg-blue-100 cursor-pointer"
            >
              {b.option}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
