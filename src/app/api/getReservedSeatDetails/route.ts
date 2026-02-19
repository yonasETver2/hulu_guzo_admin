import { query } from "@/lib/db_hulu_guzo_user";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      bus_code,
      source_city,
      destination_city,
      date,
      trip_time,
      sort_column,
      sort_direction,
    } = body;

    if (!bus_code || !source_city || !destination_city || !date || !trip_time) {
      return new Response(
        JSON.stringify({ success: false, message: "Missing parameters" }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    // --- Convert sort direction to uppercase ---
    const dir = sort_direction?.toUpperCase() === "DESC" ? "DESC" : "ASC";

    // --- Call Postgres function ---
    const result = await query(
      `SELECT * FROM "GetReservedSeatDetails"(
        $1::int,
        $2::text,
        $3::text,
        $4::text,
        $5::date,
        $6::time,
        $7::text,
        $8::text
      )`,
      [
        providerID,
        bus_code,
        source_city,
        destination_city,
        date,
        trip_time,
        sort_column || "seat_number",
        dir,
      ],
    );

    const data = Array.isArray(result) ? result : [];
    return new Response(JSON.stringify({ success: true, data }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: any) {
    console.error("GetReservedSeatDetails API Error:", error);
    return new Response(
      JSON.stringify({
        success: false,
        message: error.message || "Database query failed",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}
