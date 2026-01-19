import { query } from "@/lib/db_hulu_guzo";
import { CONST } from "@/tools/constants";

const providerId = CONST.transporterID.id;

export async function POST(request) {
  try {
    const body = await request.json();
    const { provider_id, sort_col, sort_dir } = body;

    const id = provider_id || providerId;
    const col = sort_col || "id";
    const dir = sort_dir || "asc";

    if (!id) {
      return new Response(
        JSON.stringify({ success: false, message: "Missing provider_id" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // ✅ Call stored procedure with sort options
    const result = await query(
      "CALL GetSupportiveStaffByProviderAndSort(?, ?, ?)",
      [id, col, dir]
    );

    // MySQL CALL returns nested arrays
    const data = result[0] || [];

    return new Response(JSON.stringify({ success: true, data }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("GetSupportiveStaffByProviderAndSort API Error:", error);
    return new Response(
      JSON.stringify({ success: false, message: error.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
