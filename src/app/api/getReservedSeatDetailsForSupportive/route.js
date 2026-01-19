import { query } from "@/lib/db_hulu_guzo_user";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

export async function POST(request) {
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
      check_in, // NEW
      station, // NEW
    } = body;

    if (!bus_code || !source_city || !destination_city || !date || !trip_time) {
      return new Response(
        JSON.stringify({ success: false, message: "Missing parameters" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const result = await query(
      "CALL GetReservedSeatDetailsSortFilter(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [
        providerID,
        bus_code,
        source_city,
        destination_city,
        date,
        trip_time,
        sort_column || "seat_number",
        sort_direction || "ASC",
        check_in || null, // pass to SP
        station || null, // pass to SP
      ]
    );

    const data = Array.isArray(result) ? result[0] : [];
    return new Response(JSON.stringify({ success: true, data }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("API Error:", error);
    return new Response(
      JSON.stringify({ success: false, message: error.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

