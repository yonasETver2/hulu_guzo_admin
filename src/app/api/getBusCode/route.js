import { query } from "@/lib/db_hulu_guzo";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

export async function GET() {
  try {
    // Pass providerID as parameter
    const [rows] = await query("CALL GetBusCodesByProvider(?)", [providerID]);

    // Normalize the result
    const busCodes =
      Array.isArray(rows) && Array.isArray(rows[0]) ? rows[0] : rows;
    const busCodeList = Array.isArray(busCodes) ? busCodes : [busCodes];

    return new Response(JSON.stringify(busCodeList), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error fetching bus codes:", error);
    return new Response(JSON.stringify({ error: "Database query failed" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
