import { NextResponse } from "next/server";
import { query } from "@/lib/db_hulu_guzo";

type Seat = {
  seat_number: string;
  seat_row: number;
  seat_col: number;
  is_booked: boolean;
};

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const category_type = url.searchParams.get("category_type");
    const provider_id = url.searchParams.get("provider_id");

    if (!category_type || !provider_id) {
      return NextResponse.json({ success: false, error: "Missing params" });
    }

    // ✅ Query Postgres function
    const seatsResult = await query(
      `SELECT * FROM get_seats_by_category($1::int, $2::text)`,
      [parseInt(provider_id, 10), category_type]
    );

    const seats: Seat[] = (seatsResult.rows || []).map((row: any) => ({
      seat_number: row.seat_number,
      seat_row: row.seat_row,
      seat_col: row.seat_col,
      is_booked: false,
    }));

    // Bus layouts
    const busLayout: Record<
      string,
      { rowSeats: Record<number, number>; blankIndices: Record<number, number[]> }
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

    const layout = busLayout[category_type] || { rowSeats: {}, blankIndices: {} };

    return NextResponse.json({
      success: true,
      seats,
      rowSeats: layout.rowSeats,
      blankIndices: layout.blankIndices,
    });
  } catch (err: any) {
    console.error("getSeats API Error:", err);
    return NextResponse.json({ success: false, error: err.message });
  }
}
