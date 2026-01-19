import { query } from "@/lib/db_hulu_guzo";
import { CONST } from "@/tools/constants";

const provider_id = CONST.transporterID.id;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { source_city, destination_city, extraInfo } = body;

    if (!source_city || !destination_city || !extraInfo) {
      return new Response(
        JSON.stringify({ message: "Missing required fields" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const extraInfoJson = JSON.stringify(extraInfo);

    const result = await query(`CALL InsertStationFromObject(?, ?, ?, ?)`, [
      source_city,
      destination_city,
      provider_id,
      extraInfoJson,
    ]);

    return new Response(JSON.stringify({ success: true, data: result }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: any) {
    console.error("API Error:", error);
    return new Response(
      JSON.stringify({ success: false, message: error.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
