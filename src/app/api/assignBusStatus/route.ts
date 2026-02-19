import { query } from "@/lib/db_hulu_guzo";
import { CONST } from "@/tools/constants";

const providerId = CONST.transporterID.id;

export async function POST(request: Request) {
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
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    // ✅ Call stored procedure using Neon/Postgres syntax
    const result = await query(
      `SELECT * FROM  assign_bus_current_status(
        $1::int,
        $2::text,
        $3::text,
        $4::text,
        $5::date,
        $6::time,
        $7::text
      )`,
      [providerId, busCode, sourceCity, destinationCity, date, time, busStatus],
    );

    // The procedure might SELECT a message; extract if exists
    const message = result?.rows?.[0]?.message || "Status updated successfully";

    return new Response(JSON.stringify({ success: true, message }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: any) {
    console.error("assign_bus_current_status API Error:", error);
    return new Response(
      JSON.stringify({ success: false, message: error.message }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}
