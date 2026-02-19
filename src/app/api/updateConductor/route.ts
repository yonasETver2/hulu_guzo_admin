import { query } from "@/lib/db_hulu_guzo"; 
import { CONST } from "@/tools/constants";

const providerId = CONST.transporterID.id;

// Convert empty strings or undefined to null
const safe = (val: string | number | undefined | null) => (val === undefined || val === "" ? null : val);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      provider_id,
      supportive_id,
      first_name,
      middel_name,
      last_name,
      first_name_amh,
      middel_name_amh,
      last_name_amh,
      sex,
      national_id,
      date_of_hired,
    } = body;

    const id = provider_id || providerId;

    if (!id || !supportive_id) {
      return new Response(
        JSON.stringify({
          success: false,
          message: "Missing provider_id or supportive_id",
        }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    await query(
      `SELECT * FROM update_supportive_staff_by_provider_and_id (
        $1::int, $2::int, $3::text, $4::text, $5::text, 
        $6::text, $7::text, $8::text, $9::text, $10::text, $11::date
      )`,
      [
        id,
        supportive_id,
        safe(first_name),
        safe(middel_name),
        safe(last_name),
        safe(first_name_amh),
        safe(middel_name_amh),
        safe(last_name_amh),
        safe(sex),
        safe(national_id),
        safe(date_of_hired),
      ]
    );

    return new Response(
      JSON.stringify({
        success: true,
        message: "Supportive staff updated successfully",
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error: any) {
    console.error("UpdateSupportiveStaffByProviderAndId API Error:", error);
    return new Response(
      JSON.stringify({ success: false, message: error.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
