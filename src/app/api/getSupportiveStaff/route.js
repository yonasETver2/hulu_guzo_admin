import { query } from "@/lib/db_hulu_guzo";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

export async function GET() {
  try {
    const [rows] = await query("CALL GetSupportiveStaffByProvider(?)", [
      providerID,
    ]);
    const suportiveStaffs =
      Array.isArray(rows) && Array.isArray(rows[0]) ? rows[0] : rows;
    const staffList = Array.isArray(suportiveStaffs)
      ? suportiveStaffs
      : [suportiveStaffs];

    return new Response(JSON.stringify(staffList), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error fetching cities:", error);
    return new Response(JSON.stringify({ error: "Database query failed" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
