import { query } from "@/lib/db_hulu_guzo_user"; // Assuming this query helper is set up for PostgreSQL
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      tiket_number,
      provider_id,
      source_city,
      destination_city,
      trip_date,
      trip_time,
    } = body;

    const id = provider_id || providerID;

    // Validate required fields
    if (
      !tiket_number ||
      !id ||
      !source_city ||
      !destination_city ||
      !trip_date ||
      !trip_time
    ) {
      return new Response(
        JSON.stringify({
          success: false,
          message:
            "❌ Missing required parameters. Please ensure all ticket and trip details are provided.",
        }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    // Query PostgreSQL instead of MySQL
    const result = await query(
      `SELECT * FROM ScanTiketNumber($1::text, $2::int, $3::text, $4::text, $5::date, $6::time)`,
      [tiket_number, id, source_city, destination_city, trip_date, trip_time],
    );

    const data = Array.isArray(result) ? result : [];

    if (data.length === 0) {
      return new Response(
        JSON.stringify({
          success: false,
          message:
            "⚠️ No valid ticket found for this route or it’s already been checked in.",
        }),
        { status: 404, headers: { "Content-Type": "application/json" } },
      );
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: `✅ Ticket successfully verified for ${data[0].full_name}.`,
        data,
      }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  } catch (error: any) {
    console.error("ScanTiketNumber API Error:", error);
    return new Response(
      JSON.stringify({
        success: false,
        message: "🚨 Internal server error while verifying ticket.",
        error: error.message,
      }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}
