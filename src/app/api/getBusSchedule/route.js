import { query } from "@/lib/db_hulu_guzo";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

export async function POST(req) {
  try {
    const body = await req.json();

    const {
      startDate = null,
      endDate = null,
      sourceCity = null,
      destinationCity = null,
      year = null,
      selectedMonths = [], // from frontend
      sortColumn = "bus_code",
      sortDirection = "ASC",
    } = body;

    // Convert array of months to comma-separated string (e.g. "1,3,5")
    const monthParam =
      selectedMonths && selectedMonths.length > 0
        ? selectedMonths.join(",")
        : null;

    const [rows] = await query(
      `CALL GetBusScheduleByProvider(?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        providerID,
        startDate,
        endDate,
        sourceCity,
        destinationCity,
        year,
        monthParam, // pass as string like "1,3,5"
        sortColumn,
        sortDirection.toUpperCase(),
      ]
    );

    const scheduleList =
      Array.isArray(rows) && Array.isArray(rows[0]) ? rows[0] : rows;

    return new Response(JSON.stringify({ success: true, data: scheduleList }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error fetching bus schedules:", error);
    return new Response(
      JSON.stringify({ success: false, message: "Database query failed" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
