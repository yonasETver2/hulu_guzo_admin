import { busLayout, BusCode } from "@/tools/constants";
import type { SeatIdsType } from "../types";

export const buildEmptySeatMap = (code: BusCode): SeatIdsType => {
  const layout = busLayout[code];
  if (!layout) return { rowSeats: {}, blankIndices: {} };

  const seatMap: SeatIdsType = {
    rowSeats: layout.rowSeats,
    blankIndices: layout.blankIndices,
  };

  Object.entries(layout.rowSeats).forEach(([rowStr, seatCount]) => {
    const row = parseInt(rowStr, 10);
   const blanks = layout.blankIndices?.[row as keyof typeof layout.blankIndices] || [];


    for (let col = 1; col <= seatCount; col++) {
      if (blanks.includes(col)) continue;
      seatMap[`${row}-${col}`] = ""; // dynamic seat keys
    }
  });

  return seatMap;
};
