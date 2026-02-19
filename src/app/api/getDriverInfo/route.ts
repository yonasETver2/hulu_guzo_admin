import { query } from "@/lib/db_hulu_guzo";
import { CONST } from "@/tools/constants";

const providerId = CONST.transporterID.id;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { provider_id, sort_col, sort_dir } = body;

    const id = provider_id || providerId;
    const col = sort_col || "id";
    const dir = sort_dir || "asc";

    if (!id) {
      return new Response(
        JSON.stringify({ success: false, message: "Missing provider_id" }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    // ✅ Call Postgres function with sorting options
    const result = await query(
      `SELECT * FROM getdriverinfobyproviderandsort($1::int, $2::text, $3::text)`,
      [id, col, dir],
    );

    // Extract rows
    const data = Array.isArray(result.rows) ? result.rows : [];

    return new Response(JSON.stringify({ success: true, data }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: any) {
    console.error("GetDriverInfoByProviderAndSort API Error:", error);
    return new Response(
      JSON.stringify({
        success: false,
        message: error.message || "Database query failed",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}
