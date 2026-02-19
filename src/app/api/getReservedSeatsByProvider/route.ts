// /api/getReservedSeatsByProvider.ts
import { NextResponse } from "next/server";
import { query } from "@/lib/db_hulu_guzo_user"; // Your Neon DB connection
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id; // Ensure this is correct

export async function POST(request: Request) {
  try {
    // Parse request JSON body
    const body = await request.json().catch(() => ({}));
    const { sortColumn = "TripDate", sortDirection = "asc" } = body;

    // Validate sort direction
    const validDirections = ["asc", "desc"];
    const direction = validDirections.includes(sortDirection.toLowerCase())
      ? sortDirection.toLowerCase()
      : "asc";

    // Validate sort column
    const validColumns = ["BusCode","SourceCity","DestinationCity","TripDate","TripTime"];
    const column = validColumns.includes(sortColumn) ? sortColumn : "TripDate";

    if (!providerID || providerID <= 0) {
      throw new Error("Invalid provider ID.");
    }

    // Call the PostgreSQL function
    const rows = await query(
      `SELECT * FROM get_all_reserved_seats_by_provider_sorted($1::int, $2::text, $3::text)`,
      [providerID, column, direction]
    );

    // Ensure the result is an array
    const data = Array.isArray(rows) ? rows : [];

    return NextResponse.json(
      { success: true, data },
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error: any) {
    console.error("API Error:", error.message || error);
    console.error("Stack Trace:", error.stack);

    return NextResponse.json(
      { success: false, message: error.message || "Failed to fetch reserved seats", data: [] },
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
