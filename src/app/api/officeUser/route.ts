import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import bcrypt from "bcryptjs";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

export async function GET() {
  try {
    // Cast result as any[][] so TypeScript allows [0] indexing
    const result = (await query("CALL get_users_by_provider(?)", [providerID])) as any[][];

    // Stored procedure result format: [ [rows], metadata ]
    const users = result[0];

    return NextResponse.json({ users });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}

// Type the request parameter as Request
export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      email_adress: string;
      user_name: string;
      usr_password: string;
      confirm_password: string;
      user_type: string;
      supportive_id?: string | null;
    };

    const { email_adress, user_name, usr_password, confirm_password, user_type, supportive_id } = body;

    const finalSupportiveId = supportive_id && supportive_id !== "" ? supportive_id : null;

    if (!email_adress || !user_name || !usr_password || !confirm_password) {
      return NextResponse.json({ message: "All fields are required" }, { status: 400 });
    }

    if (usr_password !== confirm_password) {
      return NextResponse.json({ message: "Passwords do not match" }, { status: 400 });
    }

    // Check if email already exists
    const existing = (await query("SELECT * FROM sign_up WHERE email_adress = ?", [email_adress])) as any[][];
    if (existing[0].length > 0) {
      return NextResponse.json({ message: "User already exists" }, { status: 400 });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(usr_password, 10);

    // Insert user
    await query("CALL add_sign_up_user(?, ?, ?, ?, ?, ?)", [
      email_adress,
      user_name,
      user_type,
      providerID,
      hashedPassword,
      finalSupportiveId,
    ]);

    return NextResponse.json({ message: "Office user created successfully" });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
