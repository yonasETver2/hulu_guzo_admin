import { NextResponse } from "next/server";
import { query } from "@/lib/db"; // Assuming your query helper is set up for PostgreSQL
import bcrypt from "bcryptjs";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

export async function GET() {
  try {
    if (!providerID) {
      return NextResponse.json(
        { success: false, data: [], message: "Missing providerID" },
        { status: 400 },
      );
    }

    const result = await query(
      `SELECT * FROM get_supportive_staff_by_provider($1::int)`,
      [providerID],
    );

    const staffList = Array.isArray(result.rows)
      ? result.rows.map((u: any) => ({
          supportive_id: u.supportive_id,
          full_name_english: u.eng_name,
          full_name_amh: u.amh_name,
        }))
      : [];

    return NextResponse.json({ success: true, data: staffList });
  } catch (error: any) {
    console.error("Error fetching supportive staff:", error);
    return NextResponse.json(
      {
        success: false,
        data: [],
        message: error.message || "Database query failed",
      },
      { status: 500 },
    );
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

    const {
      email_adress,
      user_name,
      usr_password,
      confirm_password,
      user_type,
      supportive_id,
    } = body;

    const finalSupportiveId =
      supportive_id && supportive_id !== "" ? Number(supportive_id) : null;

    if (!email_adress || !user_name || !usr_password || !confirm_password) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 },
      );
    }

    if (usr_password !== confirm_password) {
      return NextResponse.json(
        { message: "Passwords do not match" },
        { status: 400 },
      );
    }

    // Check if email already exists in PostgreSQL
    const existing = await query(
      `SELECT 1 FROM sign_up WHERE email_adress = $1::text`,
      [email_adress],
    );

    if (existing.rows.length > 0) {
      return NextResponse.json(
        { message: "User already exists" },
        { status: 400 },
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(usr_password, 10);

    // Insert user (replace CALL with SELECT for PostgreSQL)
    await query(
      `SELECT add_sign_up_user($1::text, $2::text, $3::text, $4::int, $5::text, $6::int)`,
      [
        email_adress,
        user_name,
        user_type,
        providerID,
        hashedPassword,
        finalSupportiveId,
      ],
    );

    return NextResponse.json({ message: "Office user created successfully" });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
