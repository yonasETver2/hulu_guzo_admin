// types.ts (optional, or keep in your component)
export type BusCode = "Large Bus" | "Min Bus";

export type SeatIdsType = {
  rowSeats: Record<number, number>;
  blankIndices?: Record<number, number[]>;
} & {
  [seatKey: string]: string | Record<number, number> | Record<number, number[]> | undefined;
};
