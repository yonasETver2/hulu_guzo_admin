import { query } from "@/lib/db_hulu_guzo";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

export async function POST(request) {
  try {
    const body = await request.json();

    const {
      cityOne,
      cityTwo,
      cityOneAmh,
      cityTwoAmh,
      busCode,
      driver,
      suportive,
      price,
      selectedDatesByMonth,
    } = body;

    if (
      !cityOne ||
      !cityTwo ||
      !cityOneAmh ||
      !cityTwoAmh ||
      !busCode ||
      !driver ||
      !suportive ||
      !price ||
      !selectedDatesByMonth
    ) {
      return new Response(
        JSON.stringify({ message: "Missing required fields" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const selectedDatesJson = JSON.stringify(selectedDatesByMonth);

    const result = await query(
      `CALL assign_bus_with_dates(?, ?, ?, ?, ?, ?, ?,?,?, ?)`,
      [
        cityOne,
        cityOneAmh,
        cityTwo,
        cityTwoAmh,
        busCode,
        driver,
        suportive,
        price,
        providerID,
        selectedDatesJson,
      ]
    );

    return new Response(JSON.stringify({ success: true, data: result }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("API Error:", error);
    return new Response(
      JSON.stringify({ success: false, message: error.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
