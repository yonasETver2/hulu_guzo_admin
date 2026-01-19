import { query } from "@/lib/db_hulu_guzo";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

// ✅ Type the request parameter as Request
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      assignBusId: string | number;
      sourceCity: string;
      sourceCityAmh: string;
      destinationCity: string;
      destinationCityAmh: string;
      date: string;
      time: string;
      pricePerSeat: number;
    };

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

    // ✅ Validate required fields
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
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // ✅ Call stored procedure
    await query("CALL UpdateBusAssignment(?, ?, ?, ?, ?, ?, ?, ?, ?)", [
      assignBusId,
      sourceCity,
      sourceCityAmh,
      destinationCity,
      destinationCityAmh,
      date,
      time,
      pricePerSeat,
      providerID,
    ]);

    return new Response(
      JSON.stringify({
        success: true,
        message: "Bus assignment updated successfully",
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error: any) {
    console.error("UpdateBusAssignment API Error:", error);
    return new Response(
      JSON.stringify({ success: false, message: error.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
