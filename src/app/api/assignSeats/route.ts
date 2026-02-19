import { NextResponse } from "next/server";
import { query } from "@/lib/db_hulu_guzo";
import { CONST } from "@/tools/constants";

export async function POST(req: Request) {
  try {
    const { category_type, seat_data, in_layout } = await req.json();

    if (!category_type || !seat_data || !in_layout) {
      return NextResponse.json(
        { success: false, error: "category_type and seat_data are required" },
        { status: 400 },
      );
    }

    // ✅ Neon/Postgres CALL syntax with placeholders and type casts
   await query(
  `SELECT * FROM assign_seats_by_bus_category (
    $1::int,
    $2::text,
    $3::jsonb,
    $4::jsonb
  )`,
  [
    CONST.transporterID.id,
    category_type,
    JSON.stringify(seat_data),
    JSON.stringify(in_layout),
  ],
);


    return NextResponse.json({
      success: true,
      message: "Seats assigned successfully",
    });
  } catch (err: any) {
    console.error("assignSeatsByBusCategory API Error:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to assign seats" },
      { status: 500 },
    );
  }
}
