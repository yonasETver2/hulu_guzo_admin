import { NextResponse } from "next/server";
import { query } from "@/lib/db_hulu_guzo"; // Assuming this is your PostgreSQL query helper
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      fName,
      mName,
      lName,
      fNameAmh,
      mNameAmh,
      lNameAmh,
      sex,
      nID,
      currentDate,
    } = body;

    // Check for missing fields
    if (
      !fName ||
      !mName ||
      !lName ||
      !fNameAmh ||
      !mNameAmh ||
      !lNameAmh ||
      !sex ||
      !nID ||
      !currentDate
    ) {
      return NextResponse.json({ success: false, error: "Missing fields" });
    }

    try {
      // PostgreSQL function execution instead of CALL
      const result = await query(
        `SELECT * FROM registerstaff ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
        [
          fName,
          mName,
          lName,
          fNameAmh,
          mNameAmh,
          lNameAmh,
          sex,
          nID,
          currentDate,
          providerID,
        ]
      );

      // Check if the result contains an error message (for example, a duplicate check)
      if (result && result.rows && result.rows.length > 0) {
        return NextResponse.json({
          success: false,
          error: "Plate number or bus code already exists",
        });
      }

      return NextResponse.json({
        success: true,
        message: "Staff registered successfully",
      });
    } catch (err: any) {
      console.error("PostgreSQL error:", err);
      return NextResponse.json(
        { success: false, error: "An error occurred during registration" },
        { status: 500 }
      );
    }
  } catch (error: any) {
    console.error("Error:", error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 400 }
    );
  }
}
