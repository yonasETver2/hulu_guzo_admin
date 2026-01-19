import { query } from "@/lib/db_hulu_guzo_user";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

export async function POST(request) {
  try {
    const body = await request.json();
    const { provider_id } = body;

    // Use the given provider_id or the default transporterID
    const id = provider_id || providerID;

    if (!id) {
      return new Response(
        JSON.stringify({ success: false, message: "Missing provider_id" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Call the stored procedure
    const result = await query("CALL GetAllTripsByProviderId(?)", [id]);

    // Handle MySQL multi-result format (result[0] is usually the dataset)
    const data = Array.isArray(result) ? result[0] : [];

    return new Response(JSON.stringify({ success: true, data }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("GetBusTripsByProviderId API Error:", error);
    return new Response(
      JSON.stringify({ success: false, message: error.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
