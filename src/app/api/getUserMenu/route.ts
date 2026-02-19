import { NextResponse } from "next/server";
import { query } from "@/lib/db"; // Neon query helper

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const sign_up_id = searchParams.get("sign_up_id");

    if (!sign_up_id) {
      return NextResponse.json(
        { error: "sign_up_id is required" },
        { status: 400 },
      );
    }

    // ✅ Use PostgreSQL-style parameter $1
    const results = await query(
      `SELECT url_id FROM service_url WHERE sign_up_id = $1`,
      [Number(sign_up_id)],
    );

    // Map results to array of IDs
    const urlIds = results.rows.map((r: any) => Number(r.url_id));

    //console.log("User allowed menu IDs:", urlIds);

    return NextResponse.json({ urlIds });
  } catch (err) {
    console.error("getUserMenu error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
