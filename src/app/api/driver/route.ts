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
      return NextResponse.json({ success: false, error: "Missing fields" });
    }
    try {
      // Call stored procedure
      await query("CALL registerDriver(?,?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", [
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
      ]);

      return NextResponse.json({
        success: true,
        message: "Bus registered successfully",
      });
    } catch (err: any) {
      if (err.message.includes("Duplicate")) {
        return NextResponse.json({
          success: false,
          error: "Plate number or bus code already exists",
        });
      }
      throw err;
    }
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 400 }
    );
  }
}
