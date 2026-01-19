import { query } from "@/lib/db_hulu_guzo";
import { CONST } from "@/tools/constants";

const transporterID = CONST.transporterID.id;

export async function GET() {
  try {
    // Call the stored procedure with the transporterID parameter
    const rows: any = await query("CALL get_transport_provider_by_id(?)", [
      transporterID,
    ]);

    const providers = rows[0].map((r: any) => ({
      id: r.id,
      name: r.transporter_name,
      logo: r.image_data
        ? `data:${r.image_type};base64,${r.image_data.toString("base64")}`
        : null,
      latitude: r.latitude,
      longitude: r.longitude,
    }));

    return new Response(JSON.stringify({ success: true, data: providers }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: any) {
    console.error("Transporters API Error:", error);
    return new Response(
      JSON.stringify({ success: false, message: error.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
