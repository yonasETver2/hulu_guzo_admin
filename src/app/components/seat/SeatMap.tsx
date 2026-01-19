"use client";
import React, {
  useState,
  Dispatch,
  SetStateAction,
  ChangeEvent,
  KeyboardEvent,
} from "react";
import SeatRow from "./SeatRow";
import Image from "next/image";

// Define the seat map type

import type { SeatIdsType } from "./types";

interface SeatMapProps {
  seatIds: SeatIdsType;
  setSeatIds: Dispatch<SetStateAction<SeatIdsType>>;
}

export default function SeatMap({ seatIds, setSeatIds }: SeatMapProps) {
  const [inputVisibility, setInputVisibility] = useState<
    Record<string, boolean>
  >({});

  const toggleInput = (key: string) =>
    setInputVisibility((prev) => ({ ...prev, [key]: !prev[key] }));

  const handleChangeSeat = (key: string, e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.trim();

    if (value && Object.values(seatIds).includes(value)) {
      alert("Duplicate seat number!");
      return;
    }

    setSeatIds((prev) => ({ ...prev, [key]: value }));
  };

  const handleKeyDown = (key: string, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      setInputVisibility((prev) => ({ ...prev, [key]: false }));
    }
  };

  return (
    <div className="overflow-x-auto">
      <div className="inline-flex space-x-2 border p-2 rounded-lg min-w-max">
        <div className="space-y-2">
          {Object.entries(seatIds.rowSeats || {}).map(([row, seats]) => {
            // Filter seatIds to remove rowSeats and blankIndices
            const seatValues = Object.fromEntries(
              Object.entries(seatIds).filter(
                ([key]) => !["rowSeats", "blankIndices"].includes(key)
              )
            ) as Record<string, string | number | undefined>;

            return (
              <SeatRow
                key={row}
                rowIndex={row}
                seats={seats}
                blanks={seatIds.blankIndices?.[parseInt(row)] || []}
                seatIds={seatValues} // <- pass the filtered seat numbers here
                inputVisibility={inputVisibility}
                onInputToggle={toggleInput}
                onChangeSeat={handleChangeSeat}
                onKeyDown={handleKeyDown}
              />
            );
          })}
        </div>

        <div className="flex-shrink-0">
          <Image
            src="/assets/images/driver_seat.png"
            alt="driver"
            width={100}
            height={200}
          />
        </div>
      </div>
    </div>
  );
}
