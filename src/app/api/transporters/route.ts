import { query } from "@/lib/db_hulu_guzo"; // Assuming this is your PostgreSQL query helper
import { CONST } from "@/tools/constants";

const transporterID = CONST.transporterID.id;

export async function GET() {
  try {
    // Fetch the transport provider data
    const { rows } = await query(
      "SELECT * FROM get_transport_provider_by_id($1)",
      [transporterID],
    );

    // Map through the rows to format the response data
    const providers = rows.map((r: any) => ({
      id: r.id,
      name: r.transporter_name,
      logo: r.image_data
        ? `data:${r.image_type};base64,${Buffer.from(r.image_data).toString(
            "base64",
          )}`
        : null,
      latitude: r.latitude,
      longitude: r.longitude,
    }));

    // Return a JSON response
    return new Response(JSON.stringify({ success: true, data: providers }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: any) {
    console.error("Transporters API Error:", error);
    return new Response(
      JSON.stringify({ success: false, message: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      },
    );
  }
}
