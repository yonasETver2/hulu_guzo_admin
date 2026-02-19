import { NextResponse } from "next/server";
import { query } from "@/lib/db_hulu_guzo_user";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const result = await query(
      `
      SELECT * FROM get_bus_travel_info(
        $1::int,
        $2::text,
        $3::text,
        $4::text,
        $5::date,
        $6::time,
        $7::text,
        $8::text
      );
      `,
      [
        providerID,
        body.bus_code,
        body.source_city,
        body.destination_city,
        body.date,
        body.time,
        body.sort_column,
        body.sort_direction,
      ]
    );

    return NextResponse.json({
      success: true,
      data: result.rows ?? [],
    });
  } catch (error: any) {
    console.error("API ERROR:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
