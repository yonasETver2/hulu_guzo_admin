import { query } from "@/lib/db_hulu_guzo";
import { CONST } from "@/tools/constants";

const providerId = CONST.transporterID.id;

export async function POST(request) {
  try {
    const body = await request.json();
    const { busCode, sourceCity, destinationCity, date, time, busStatus } =
      body;

    // ✅ Validate required fields
    if (
      !busCode ||
      !sourceCity ||
      !destinationCity ||
      !date ||
      !time ||
      !busStatus
    ) {
      return new Response(
        JSON.stringify({ success: false, message: "Missing required fields" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // ✅ Call stored procedure
    const result = await query(
      "CALL assign_bus_current_status(?, ?, ?, ?, ?, ?, ?)",
      [providerId, busCode, sourceCity, destinationCity, date, time, busStatus]
    );

    // The procedure SELECTs a message, we can extract it
    const message = result[0][0]?.message || "Status updated successfully";

    return new Response(JSON.stringify({ success: true, message }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("assign_bus_current_status API Error:", error);
    return new Response(
      JSON.stringify({ success: false, message: error.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
