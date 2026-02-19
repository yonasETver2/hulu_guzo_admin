import { NextResponse } from "next/server";
import { query } from "@/lib/db_hulu_guzo";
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
      dLicense,
      nID,
      currentDate,
    } = body;

    // ✅ Validate required fields
    if (
      !fName ||
      !mName ||
      !lName ||
      !fNameAmh ||
      !mNameAmh ||
      !lNameAmh ||
      !sex ||
      !dLicense ||
      !nID ||
      !currentDate
    ) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 },
      );
    }

    try {
      // ✅ Call Neon/Postgres stored procedure
      const result = await query(
        `SELECT * FROM  registerdriver (
          $1::text, $2::text, $3::text, $4::text, $5::text, $6::text,
          $7::text, $8::text, $9::text, $10::date, $11::int
        )`,
        [
          fName,
          mName,
          lName,
          fNameAmh,
          mNameAmh,
          lNameAmh,
          sex,
          dLicense,
          nID,
          currentDate,
          providerID,
        ],
      );

      return NextResponse.json({
        success: true,
        message: "Driver registered successfully",
        data: result, // optional, if your procedure returns anything
      });
    } catch (err: any) {
      // ✅ Handle duplicate driver (Postgres unique violation)
      if (err.code === "23505") {
        return NextResponse.json(
          {
            success: false,
            error: "Driver with same license or national ID already exists",
          },
          { status: 400 },
        );
      }
      throw err;
    }
  } catch (error: any) {
    console.error("Register Driver Error:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Server error" },
      { status: 500 },
    );
  }
}
