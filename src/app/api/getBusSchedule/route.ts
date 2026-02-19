import { query } from "@/lib/db_hulu_guzo";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      startDate = null,
      endDate = null,
      sourceCity = null,
      destinationCity = null,
      year = null,
      selectedMonths = [],
      sortColumn = "bus_code",
      sortDirection = "ASC",
    } = body;

    const monthParam =
      selectedMonths.length > 0 ? selectedMonths.join(",") : null;

    // Call DB
    const result = await query(
      `SELECT * FROM get_bus_schedule_by_provider(
        $1::int,
        $2::date,
        $3::date,
        $4::text,
        $5::text,
        $6::int,
        $7::text,
        $8::text,
        $9::text
      );`,
      [
        providerID,
        startDate,
        endDate,
        sourceCity,
        destinationCity,
        year,
        monthParam,
        sortColumn,
        sortDirection.toUpperCase(),
      ]
    );

    console.log("Query result:", result);

    // Access rows
    const scheduleList = Array.isArray(result.rows) ? result.rows : [];

    return new Response(JSON.stringify({ success: true, data: scheduleList }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: any) {
    console.error("Error fetching bus schedules:", error);
    return new Response(
      JSON.stringify({
        success: false,
        message: error.message || "Database query failed",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
