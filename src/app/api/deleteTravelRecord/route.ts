import { NextResponse } from "next/server";
import { query } from "@/lib/db_hulu_guzo_user";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

export async function POST(req: Request) {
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
        { status: 400 },
      );
    }

    // --- Call Postgres stored procedure ---
    const results = await query(
      `SELECT * FROM  delete_travel_records ($1::int, $2::text, $3::text, $4::text)`,
      [providerID, bus_code, tiket_number, seat_number],
    );

    return NextResponse.json({
      success: true,
      message: "Travel records deleted successfully",
      data: results,
    });
  } catch (error: any) {
    console.error("Delete travel records error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to delete travel records",
      },
      { status: 500 },
    );
  }
}
