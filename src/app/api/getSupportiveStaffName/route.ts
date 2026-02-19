import { NextResponse } from "next/server";
import { query } from "@/lib/db_hulu_guzo";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

export async function GET() {
  try {
    const result: any = await query(
      "SELECT * FROM get_supportive_staff_by_provider($1::int)",
      [providerID]
    );

    // Make sure to access rows
    const staffList = Array.isArray(result.rows)
      ? result.rows.map((u: any) => ({
          supportive_id: u.supportive_id,
          full_name_english: u.eng_name,
          full_name_amh: u.amh_name,
        }))
      : [];

    return NextResponse.json({ success: true, data: staffList });
  } catch (error: any) {
    console.error("Get Supportive Staff Error:", error);
    return NextResponse.json({
      success: false,
      data: [],
      error: error.message,
    });
  }
}
