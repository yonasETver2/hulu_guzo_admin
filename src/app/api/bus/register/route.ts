import { NextResponse } from "next/server";
import { query } from "@/lib/db_hulu_guzo";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { plate, busCode, passSeat, busType, transporterID } = body;

    if (!plate || !busCode || !passSeat || !busType) {
      return NextResponse.json({ success: false, error: "Missing fields" });
    }

    try {
      // Call stored procedure
      await query("CALL registerBus(?,?, ?, ?, ?)", [
        plate,
        busCode,
        passSeat,
        busType,
        transporterID,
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
    console.error("Register Bus Error:", error);
    return NextResponse.json({ success: false, error: error.message });
  }
}
