import Image from "next/image";
import SeatInput from "./SeatInput";
import { ChangeEvent, KeyboardEvent } from "react";
import { useGlobalState } from "@/app/globalContext/GlobalState";

interface SeatRowProps {
  rowIndex: number | string;
  seats: number;
  blanks: number[];
  seatIds: Record<string, string | number | undefined>;
  inputVisibility: Record<string, boolean>;
  onInputToggle: (key: string) => void;
  onChangeSeat: (key: string, e: ChangeEvent<HTMLInputElement>) => void;
  onKeyDown: (key: string, e: KeyboardEvent<HTMLInputElement>) => void;
}

export default function SeatRow({
  rowIndex,
  seats,
  blanks,
  seatIds,
  inputVisibility,
  onInputToggle,
  onChangeSeat,
  onKeyDown,
}: SeatRowProps) {
  const { status } = useGlobalState();

  return (
    <div className="flex flex-wrap gap-2">
      {Array.from({ length: seats }, (_, idx) => {
        const col = idx + 1;
        const key = `${rowIndex}-${col}`;
        const isBlank = blanks.includes(col);
        const isInputVisible = inputVisibility[key];
        const seatNumber = seatIds[key] || "00";

        if (isBlank) {
          return (
            <div
              key={`blank-${key}`}
              className={`w-[40px] py-1 rounded-full ${
                status.setting?.theme === "light" ? "bg-white" : "bg-black"
              }`}
            />
          );
        }

        return (
          <button
            key={key}
            onClick={() => onInputToggle(key)}
            className={`w-[40px] md:w-[50px] py-1 rounded-full cursor-pointer
                        ${seatNumber === "00" ? "bg-gray-400" : "bg-green-300"}
                        flex flex-col items-center`}
          >
            <p className="text-[12px]">{seatNumber}</p>

            {isInputVisible && (
              <SeatInput
                value={String(seatIds[key] || "")} // <-- convert number to string
                onChange={(e) => onChangeSeat(key, e)}
                onKeyDown={(e) => onKeyDown(key, e)}
              />
            )}

            <div className="bg-white w-[20px] flex justify-center rounded-md">
              <Image
                src="/assets/icons/seat.svg"
                alt="seat"
                width={16}
                height={12}
              />
            </div>
          </button>
        );
      })}
    </div>
  );
}
