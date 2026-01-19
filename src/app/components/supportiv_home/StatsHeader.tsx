// ---------------------------
// components/supportive/StatsHeader.tsx
// ---------------------------
import React from "react";

type Props = {
  checkedSeats: number;
  totalSeats: number;
  firstStations: [string, number][];
  theme?: string;
};

export default function StatsHeader({ checkedSeats, totalSeats, firstStations, theme }: Props) {
  return (
    <div className="flex justify-end">
      <div className="flex justify-center items-center space-x-3">
        <p>{checkedSeats}/{totalSeats}</p>
        {firstStations.map(([station, count], idx) => (
          <p key={idx}>{count}/{station}</p>
        ))}
      </div>
    </div>
  );
}

