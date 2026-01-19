import { query } from "@/lib/db_hulu_guzo";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

export async function POST(request) {
  try {
    const body = await request.json();
    const { bus_code, source_city, destination_city, date, trip_time, supportive_id } = body;

    if (!bus_code || !source_city || !destination_city || !date || !trip_time || !supportive_id) {
      return new Response(
        JSON.stringify({ success: false, message: "Missing parameters" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const result = await query(
      "CALL CheckSupportiveAssignment(?, ?, ?, ?, ?, ?, ?)",
      [providerID, bus_code, source_city, destination_city, date, trip_time, supportive_id]
    );

    return new Response(
      JSON.stringify({ success: true, data: result[0] }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );

  } catch (error) {
    console.error("API Error:", error);
    return new Response(
      JSON.stringify({ success: false, message: error.message }),
      { status: 403, headers: { "Content-Type": "application/json" } }
    );
  }
}
