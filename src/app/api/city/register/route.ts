import { NextResponse } from "next/server";
import { query } from "@/lib/db_hulu_guzo";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { region, cities, status } = body; // cities is an array of { en, amh }

    if (!region || !cities || !Array.isArray(cities) || cities.length === 0) {
      return NextResponse.json({
        success: false,
        error: status.setting?.lang === "en" ? "Missing fields" : "የተዘለሉ ቦታዎች",
      });
    }

    try {
      // Call stored procedure with JSON array
      await query("CALL registerCities(?, ?, ?)", [
        region,
        JSON.stringify(cities),
        providerID,
      ]);

      return NextResponse.json({
        success: true,
        message:
          status.setting?.lang === "en"
            ? "Cities registered successfully"
            : "ከተሞች በተሳካ ሁኔታ ተመዝግቧል",
      });
    } catch (err: any) {
      if (
        err.message.includes(
          status.setting?.lang === "en" ? "Duplicate" : "ተደግሟል"
        )
      ) {
        return NextResponse.json({
          success: false,
          error: err.message, // will include which city is duplicate
        });
      }
      throw err;
    }
  } catch (error: any) {
    console.error("Register Cities Error:", error);
    return NextResponse.json({ success: false, error: error.message });
  }
}
