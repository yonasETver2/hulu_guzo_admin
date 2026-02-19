// File: src/app/api/updateDriverInfo/route.ts
import { query } from "@/lib/db_hulu_guzo"; // Your PostgreSQL query helper
import { CONST } from "@/tools/constants";

const providerId = CONST.transporterID.id;

// Convert empty strings or undefined to null
const safe = (val: any) => (val === undefined || val === "" ? null : val);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      provider_id,
      driver_id,
      first_name,
      middel_name,
      last_name,
      first_name_amh,
      middel_name_amh,
      last_name_amh,
      sex,
      driver_licence,
      national_id,
      date_of_hired,
    } = body;

    const id = provider_id || providerId;

    if (!id || !driver_id) {
      return new Response(
        JSON.stringify({
          success: false,
          message: "Missing provider_id or driver_id",
        }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Call the PostgreSQL function
    await query(
      `SELECT update_driver_by_provider_and_id(
        $1::int, $2::int, $3::text, $4::text, $5::text,
        $6::text, $7::text, $8::text, $9::text, $10::text,
        $11::text, $12::date
      )`,
      [
        id,
        driver_id,
        safe(first_name),
        safe(middel_name),
        safe(last_name),
        safe(first_name_amh),
        safe(middel_name_amh),
        safe(last_name_amh),
        safe(sex),
        safe(driver_licence),
        safe(national_id),
        safe(date_of_hired),
      ]
    );

    return new Response(
      JSON.stringify({
        success: true,
        message: "Driver updated successfully",
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error: any) {
    console.error("UpdateDriverByProviderAndId API Error:", error);
    return new Response(
      JSON.stringify({
        success: false,
        message: error.message || "Database query failed",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
