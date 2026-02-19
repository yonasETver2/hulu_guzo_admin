import { NextResponse } from "next/server";
import { query } from "@/lib/db_hulu_guzo";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { region, cities, status } = body;

    // Validate input
    if (!region || !cities || !Array.isArray(cities) || cities.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error:
            status?.setting?.lang === "en" ? "Missing fields" : "የተዘለሉ ቦታዎች",
        },
        { status: 400 },
      );
    }

    try {
      // Call Postgres/Neon procedure
      await query(
        `SELECT * FROM  registercities ($1::text, $2::jsonb, $3::int)`,
        [region, JSON.stringify(cities), providerID],
      );

      return NextResponse.json({
        success: true,
        message:
          status?.setting?.lang === "en"
            ? "Cities registered successfully"
            : "ከተሞች በተሳካ ሁኔታ ተመዝግቧል",
      });
    } catch (err: any) {
      // PostgreSQL unique violation code
      if (err.code === "23505") {
        return NextResponse.json(
          {
            success: false,
            error:
              status?.setting?.lang === "en"
                ? "One or more cities already exist"
                : "ከተሞች ተደግሟል",
          },
          { status: 400 },
        );
      }
      throw err;
    }
  } catch (error: any) {
    console.error("Register Cities Error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
