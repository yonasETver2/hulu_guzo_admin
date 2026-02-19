import { query } from "@/lib/db_hulu_guzo"; // Assuming query helper is set up for PostgreSQL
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
      supportive_id,
    } = body;

    // Validate required parameters
    if (
      !bus_code ||
      !source_city ||
      !destination_city ||
      !date ||
      !trip_time ||
      !supportive_id
    ) {
      return new Response(
        JSON.stringify({ success: false, message: "Missing parameters" }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    // Query PostgreSQL function (use SELECT instead of CALL)
    const result = await query(
      "SELECT * FROM CheckSupportiveAssignment($1::int, $2::text, $3::text, $4::text, $5::date, $6::time, $7::int)",
      [
        providerID,
        bus_code,
        source_city,
        destination_city,
        date,
        trip_time,
        supportive_id,
      ],
    );

    return new Response(JSON.stringify({ success: true, data: result }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: any) {
    console.error("API Error:", error);
    return new Response(
      JSON.stringify({ success: false, message: error.message }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}
