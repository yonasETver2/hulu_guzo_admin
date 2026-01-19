import { NextResponse } from "next/server";
import { query } from "@/lib/db_hulu_guzo";
import { CONST } from "@/tools/constants";

export async function POST(req: Request) {
  try {
    const { category_type, seat_data, in_layout } = await req.json();

    if (!category_type || !seat_data || !in_layout) {
      return NextResponse.json(
        { success: false, error: "category_type and seat_data are required" },
        { status: 400 }
      );
    }

    // Call the updated procedure
    await query("CALL assignSeatsByBusCategory(?, ?, ?,  ?)", [
      CONST.transporterID.id, // provider_id
      category_type, // category_type
      JSON.stringify(seat_data), // seat data JSON with seat_number, row, col
      JSON.stringify(in_layout),
    ]);

    return NextResponse.json({
      success: true,
      message: "Seats assigned successfully",
    });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to assign seats" },
      { status: 500 }
    );
  }
}
