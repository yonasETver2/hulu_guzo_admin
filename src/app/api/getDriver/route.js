import { query } from "@/lib/db_hulu_guzo";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

export async function GET() {
  try {
    // Pass providerID inside an array
    const [rows] = await query("CALL GetDriversByProvider(?)", [providerID]);

    const drivers =
      Array.isArray(rows) && Array.isArray(rows[0]) ? rows[0] : rows;
    const driverList = Array.isArray(drivers) ? drivers : [drivers];

    return new Response(JSON.stringify(driverList), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error fetching drivers:", error);
    return new Response(JSON.stringify({ error: "Database query failed" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
