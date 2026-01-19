import { NextResponse } from "next/server";
import { query } from "@/lib/db_hulu_guzo";

type Seat = {
  seat_no: string;
  is_booked: boolean;
  // add other fields returned by your stored procedure
};

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const category_type = url.searchParams.get("category_type");
    const provider_id = url.searchParams.get("provider_id");

    if (!category_type || !provider_id) {
      return NextResponse.json({ success: false, error: "Missing params" });
    }

    // ✅ Tell TypeScript that query returns Seat[][]
    const seatsResult = (await query(`CALL getSeatsByCategory(?, ?)`, [
      provider_id,
      category_type,
    ])) as Seat[][];

    const seats = seatsResult?.[0] || []; // MySQL procedure returns first array

    // Define the seat layout for each bus type
    const busLayout: Record<
      string,
      {
        rowSeats: Record<number, number>;
        blankIndices: Record<number, number[]>;
      }
    > = {
      "Large Bus": {
        rowSeats: { 1: 17, 2: 17, 3: 1, 4: 17, 5: 17 },
        blankIndices: { 4: [2, 9, 17], 5: [2, 9] },
      },
      "Min Bus": {
        rowSeats: { 1: 12, 2: 12, 3: 1, 4: 12, 5: 12 },
        blankIndices: { 4: [7, 12], 5: [7] },
      },
    };

    const layout = busLayout[category_type] || {
      rowSeats: {},
      blankIndices: {},
    };

    return NextResponse.json({
      success: true,
      seats,
      rowSeats: layout.rowSeats,
      blankIndices: layout.blankIndices,
    });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ success: false, error: err.message });
  }
}
