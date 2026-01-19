import { NextResponse } from "next/server";
import { query } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const { sign_up_id, role_name, description, menu_ids } = await req.json();
    // menu_ids should be an array of integers

    if (!sign_up_id || !role_name || !menu_ids || !Array.isArray(menu_ids)) {
      return NextResponse.json(
        { message: "User, role name, and menu IDs are required" },
        { status: 400 }
      );
    }

    // API POST
    const menuIdsJSON = JSON.stringify(menu_ids);

    await query("CALL AssignUserRole(?, ?, ?, ?)", [
      sign_up_id,
      role_name,
      description || "",
      menuIdsJSON,
    ]);

    return NextResponse.json({ message: "Role assigned successfully" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
