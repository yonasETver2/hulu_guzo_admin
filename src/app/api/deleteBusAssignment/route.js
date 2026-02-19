import { query } from "@/lib/db_hulu_guzo";
import { CONST } from "@/tools/constants";

const providerId = CONST.transporterID.id;

export async function POST(request) {
  try {
    const body = await request.json();
    const { busCode, sourceCity, destinationCity, date, time } = body;

    // ✅ Validate required fields
    if (!busCode || !sourceCity || !destinationCity || !date || !time) {
      return new Response(
        JSON.stringify({ success: false, message: "Missing required fields" }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    // ✅ Call Postgres stored procedure
    const result = await query(
      `SELECT * FROM  delete_bus_assignment($1::int, $2::text, $3::text, $4::text, $5::date, $6::time)`,
      [providerId, busCode, sourceCity, destinationCity, date, time],
    );

    // If procedure returns a message via SELECT, extract it
    const message =
      result?.[0]?.[0]?.message || "Bus assignment deleted successfully";

    return new Response(JSON.stringify({ success: true, message }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("delete_bus_assignment API Error:", error);
    return new Response(
      JSON.stringify({ success: false, message: error.message }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}
