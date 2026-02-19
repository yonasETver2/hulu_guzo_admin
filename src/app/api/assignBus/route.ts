import { query } from "@/lib/db_hulu_guzo";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

export async function POST(request: Request) {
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
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    const selectedDatesJson = JSON.stringify(selectedDatesByMonth);

    // ✅ Neon/Postgres-style CALL with $1, $2, ... and type casts
    const result = await query(
      `SELECT assign_bus_with_dates(
    $1::varchar,
    $2::varchar,
    $3::varchar,
    $4::varchar,
    $5::int,
    $6::int,
    $7::int,
    $8::double precision,
    $9::int,
    $10::jsonb
  )`,
      [
        cityOne,
        cityOneAmh,
        cityTwo,
        cityTwoAmh,
        Number(busCode),
        Number(driver),
        Number(suportive),
        Number(price),
        Number(providerID),
        selectedDatesJson,
      ],
    );

    return new Response(JSON.stringify({ success: true, data: result }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: any) {
    console.error("API Error:", error);
    return new Response(
      JSON.stringify({ success: false, message: error.message }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}
