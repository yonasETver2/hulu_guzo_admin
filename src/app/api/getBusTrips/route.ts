import { query } from "@/lib/db_hulu_guzo_user";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { provider_id } = body;

    // Use the given provider_id or default transporterID
    const id = provider_id || providerID;

    if (!id) {
      return new Response(
        JSON.stringify({ success: false, message: "Missing provider_id" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // ✅ Postgres function call
    const result = await query(
      `SELECT * FROM "GetAllTripsByProviderId"($1::int)`,
      [id]
    );

    // Normalize result
    const data = Array.isArray(result) ? result : [];

    return new Response(JSON.stringify({ success: true, data }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: any) {
    console.error("GetAllTripsByProviderId API Error:", error);
    return new Response(
      JSON.stringify({ success: false, message: error.message || "Server error" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
