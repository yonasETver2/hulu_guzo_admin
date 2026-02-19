import { query } from "@/lib/db_hulu_guzo";
import { CONST } from "@/tools/constants";

const providerId = CONST.transporterID.id;

// Convert empty strings or undefined to null
const safe = (val: any) => (val === undefined || val === "" ? null : val);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      assignBusId,
      sourceCity,
      sourceCityAmh,
      destinationCity,
      destinationCityAmh,
      date,
      time,
      pricePerSeat,
    } = body;

    if (
      !assignBusId ||
      !sourceCity ||
      !sourceCityAmh ||
      !destinationCity ||
      !destinationCityAmh ||
      !date ||
      !time ||
      !pricePerSeat
    ) {
      return new Response(
        JSON.stringify({ success: false, message: "Missing required fields" }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    await query(
      `SELECT * FROM update_bus_assignment (
        $1::int, $2::text, $3::text, $4::text, $5::text, 
        $6::date, $7::time, $8::numeric, $9::int
      )`,
      [
        assignBusId,
        safe(sourceCity),
        safe(sourceCityAmh),
        safe(destinationCity),
        safe(destinationCityAmh),
        safe(date),
        safe(time),
        pricePerSeat,
        providerId,
      ],
    );

    return new Response(
      JSON.stringify({
        success: true,
        message: "Bus assignment updated successfully",
      }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  } catch (error: unknown) {
    console.error("UpdateBusAssignment API Error:", error);

    const message = error instanceof Error ? error.message : String(error);

    return new Response(JSON.stringify({ success: false, message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
