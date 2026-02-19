// File: /src/app/api/listBusAssigned/route.ts
import { query } from "@/lib/db_hulu_guzo"; // Assuming query helper is set up for PostgreSQL
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

// ✅ Define a type for each bus assignment row
type BusAssignment = {
  id: number;
  bus_name: string;
  driver_name: string;
  staff_name: string;
  // Add other columns returned by your procedure here
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { sortColumn, sortDirection } = body as {
      sortColumn: string;
      sortDirection: "ASC" | "DESC";
    };

    // Validate input
    if (!sortColumn || !sortDirection) {
      return new Response(
        JSON.stringify({ message: "Missing required fields" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        },
      );
    }

    // Call PostgreSQL function (use SELECT instead of CALL)
    const result = await query(
      `SELECT * FROM get_bus_assignments_with_staff_by_provider($1::int, $2::text, $3::text)`,
      [providerID, sortColumn, sortDirection],
    );

    // ✅ Return result directly (PostgreSQL returns a flat array of rows)
    return new Response(
      JSON.stringify({ success: true, data: result }), // result is now directly the array of bus assignments
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      },
    );
  } catch (error: any) {
    console.error("API Error:", error);
    return new Response(
      JSON.stringify({ success: false, message: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      },
    );
  }
}
