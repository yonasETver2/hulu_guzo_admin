// File: /src/app/api/listForUpdate/route.ts
import { query } from "@/lib/db_hulu_guzo";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      startDate: string;
      endDate: string;
      sourceCity?: string;
      destinationCity?: string;
      sortColumn: string;
      sortDirection: "ASC" | "DESC";
    };

    const {
      startDate,
      endDate,
      sourceCity,
      destinationCity,
      sortColumn,
      sortDirection,
    } = body;

    // Validate input
    if (!startDate || !endDate || !sortColumn || !sortDirection) {
      return new Response(
        JSON.stringify({ message: "Missing required fields" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    // Call procedure (7 parameters)
    const result = (await query(
      "CALL GetBusAssignmentsByDateRangeAndSort(?, ?, ?, ?, ?, ?, ?)",
      [
        providerID,
        startDate,
        endDate,
        sourceCity || "",
        destinationCity || "",
        sortColumn,
        sortDirection,
      ]
    )) as any[][]; // type-safe cast for MySQL result

    return new Response(
      JSON.stringify({ success: true, data: result[0] }), // result[0] = rows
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
