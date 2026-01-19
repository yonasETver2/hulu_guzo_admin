import { NextResponse } from "next/server";
import { query } from "@/lib/db_hulu_guzo_user";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

export async function POST(req) {
  try {
    const body = await req.json();
    const { bus_code, tiket_number, seat_number } = body;

    // --- Validate required fields ---
    if (!bus_code || !tiket_number || !seat_number) {
      return NextResponse.json(
        {
          success: false,
          error: "bus_code, tiket_number, and seat_number are required",
        },
        { status: 400 }
      );
    }

    // --- Call stored procedure to delete records ---
    const results = await query("CALL delete_travel_records(?, ?, ?, ?)", [
      providerID,
      bus_code,
      tiket_number,
      seat_number,
    ]);

    return NextResponse.json({
      success: true,
      message: "Travel records deleted successfully",
      data: results,
    });
  } catch (error) {
    console.error("Delete travel records error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete travel records" },
      { status: 500 }
    );
  }
}
