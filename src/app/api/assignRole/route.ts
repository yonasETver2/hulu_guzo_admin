import { NextResponse } from "next/server";
import { query } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const { sign_up_id, role_name, description, menu_ids } = await req.json();
    // menu_ids should be an array of integers

    if (!sign_up_id || !role_name || !menu_ids || !Array.isArray(menu_ids)) {
      return NextResponse.json(
        { message: "User, role name, and menu IDs are required" },
        { status: 400 },
      );
    }

    // Convert menu IDs array to JSON string
    const menuIdsJSON = JSON.stringify(menu_ids);

    // ✅ Neon/Postgres CALL syntax with placeholders
    await query(
      `SELECT * FROM "AssignUserRole"($1::int, $2::text, $3::text, $4::jsonb)`,
      [
        Number(sign_up_id),
        role_name,
        description || "",
        menu_ids, // pass the array directly, NOT JSON.stringify
      ],
    );

    return NextResponse.json({ message: "Role assigned successfully" });
  } catch (error: any) {
    console.error("AssignUserRole API Error:", error);
    return NextResponse.json(
      { message: error.message || "Server error" },
      { status: 500 },
    );
  }
}
