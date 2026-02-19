import { NextResponse } from "next/server";
import { query } from "@/lib/db_hulu_guzo"; // use your actual db helper
import { CONST } from "@/tools/constants";

export async function GET() {
  const providerID = CONST.transporterID?.id;

  try {
    if (!providerID) {
      return NextResponse.json({
        success: false,
        data: [],
        message: "Missing providerID",
      }, { status: 400 });
    }

    const result = await query(
      `SELECT * FROM get_supportive_staff_by_provider($1::int)`,
      [providerID]
    );

    const staffList = Array.isArray(result.rows)
      ? result.rows.map((u: any) => ({
          supportive_id: u.supportive_id,
          full_name_english: u.eng_name,
          full_name_amh: u.amh_name,
        }))
      : [];

    return NextResponse.json({ success: true, data: staffList });
  } catch (error: any) {
    console.error("Error fetching supportive staff:", error);
    return NextResponse.json({
      success: false,
      data: [],
      message: error.message || "Database query failed",
    }, { status: 500 });
  }
}
