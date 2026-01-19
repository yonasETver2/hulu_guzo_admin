// File: /src/app/api/listBusAssigned/route.ts
import { query } from "@/lib/db_hulu_guzo";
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
        }
      );
    }

    // Call procedure and assert type as array of arrays
    const result = (await query(
      "CALL get_bus_assignments_with_staff_by_provider (?, ?, ?)",
      [providerID, sortColumn, sortDirection]
    )) as BusAssignment[][];

    // ✅ result[0] is now known to be BusAssignment[]
    return new Response(
      JSON.stringify({ success: true, data: result[0] }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error: any) {
    console.error("API Error:", error);
    return new Response(
      JSON.stringify({ success: false, message: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
