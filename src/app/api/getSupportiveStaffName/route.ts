import { NextResponse } from "next/server";
import { query } from "@/lib/db_hulu_guzo";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id; // same as you used

export async function GET() {
  try {
    // Call stored procedure
    const result: any = await query(
      "CALL get_supportive_staff_by_provider(?)",
      [providerID]
    );

    /**
     * MySQL stored procedures return data as:
     * [ [rows], [metadata] ]
     * So we return result[0]
     */
    const staffList = result[0];

    return NextResponse.json({
      success: true,
      data: staffList,
    });
  } catch (error: any) {
    console.error("Get Supportive Staff Error:", error);
    return NextResponse.json({
      success: false,
      error: error.message,
    });
  }
}
