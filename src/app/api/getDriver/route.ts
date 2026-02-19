import { query } from "@/lib/db_hulu_guzo";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

export async function GET() {
  try {
    if (!providerID) {
      return new Response(
        JSON.stringify({ success: false, message: "Missing providerID" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Call the Postgres function
    const result = await query(
      `SELECT * FROM get_drivers_by_provider($1::int)`,
      [providerID]
    );

    // Extract rows
    const driverList = result.rows ?? [];

    return new Response(JSON.stringify(driverList), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: any) {
    console.error("Error fetching drivers:", error);
    return new Response(
      JSON.stringify({
        success: false,
        message: error.message || "Database query failed",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
