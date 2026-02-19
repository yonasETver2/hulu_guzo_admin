import { query } from "@/lib/db_hulu_guzo"; // Assuming this is your PostgreSQL query helper
import { CONST } from "@/tools/constants";

const provider_id = CONST.transporterID.id;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { source_city, destination_city, extraInfo } = body;

    // Validate input
    if (!source_city || !destination_city || !extraInfo) {
      return new Response(
        JSON.stringify({ message: "Missing required fields" }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    // Insert the extraInfo as a JSON object directly
    const extraInfoJson = extraInfo;

    // Call PostgreSQL function instead of MySQL stored procedure
    const result = await query(
      `SELECT * FROM insert_station_from_object($1::text, $2::text, $3::int, $4::jsonb)`,
      [source_city, destination_city, provider_id, extraInfoJson],
    );

    // Assuming the function returns a single row with the inserted data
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
