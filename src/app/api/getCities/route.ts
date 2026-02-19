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

    // Execute Postgres function
    const result = await query(`SELECT * FROM getcitybyprovider($1::int)`, [
      providerID,
    ]);

    // Extract rows
    const cityList = result.rows ?? [];

    // Sort cityList alphabetically (case-insensitive)
    cityList.sort((a, b) =>
      a.city_name.toLowerCase().localeCompare(b.city_name.toLowerCase())
    );

    return new Response(JSON.stringify(cityList), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: any) {
    console.error("Error fetching cities:", error);
    return new Response(
      JSON.stringify({
        success: false,
        message: error.message || "Database query failed",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
