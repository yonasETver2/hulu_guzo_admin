import { NextResponse } from "next/server";
import { query } from "@/lib/db";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const sign_up_id = searchParams.get("sign_up_id");

    if (!sign_up_id) {
      return NextResponse.json(
        { error: "sign_up_id is required" },
        { status: 400 }
      );
    }

    // Get menu IDs for this user
    const results = await query(
      "SELECT url_id FROM service_url WHERE sign_up_id = ?",
      [sign_up_id]
    );

    // Map results to array of IDs
    const urlIds = results.map((r) => Number(r.url_id));

    //console.log("User allowed menu IDs:", urlIds);

    return NextResponse.json({ urlIds });
  } catch (err) {
    console.error("getUserMenu error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
