import { NextResponse } from "next/server";
import { query } from "@/lib/db_hulu_guzo";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { plate, busCode, passSeat, busType, transporterID } = body;

    if (!plate || !busCode || !passSeat || !busType) {
      return NextResponse.json(
        { success: false, error: "Missing fields" },
        { status: 400 },
      );
    }

    try {
      // ✅ Neon/Postgres CALL with placeholders and type casts
      await query(
        `SELECT * FROM registerbus (
          $1::text,
          $2::text,
          $3::int,
          $4::text,
          $5::int
        )`,
        [plate, busCode, passSeat, busType, transporterID],
      );

      return NextResponse.json({
        success: true,
        message: "Bus registered successfully",
      });
    } catch (err: any) {
      // Handle unique/duplicate errors from Postgres
      if (
        err.code === "23505" || // unique_violation
        (err.message && err.message.toLowerCase().includes("duplicate"))
      ) {
        return NextResponse.json({
          success: false,
          error: "Plate number or bus code already exists",
        });
      }
      throw err;
    }
  } catch (error: any) {
    console.error("Register Bus Error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
