import { query } from "@/lib/db_hulu_guzo";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

export async function GET() {
  try {
    if (!providerID) {
      return new Response(
        JSON.stringify({ error: "Missing providerID" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // ✅ Execute function returning table
    const result = await query(
      `SELECT * FROM get_bus_codes_by_provider($1::int)`,
      [providerID]
    );

    const busCodeList = result.rows ?? [];

    return new Response(JSON.stringify(busCodeList), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: any) {
    console.error("Error fetching bus codes:", error);
    return new Response(
      JSON.stringify({ error: error.message || "Database query failed" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
