// File: /src/app/api/listForStation/route.ts
import { query } from "@/lib/db_hulu_guzo"; // PostgreSQL helper
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      sourceCity?: string;
      destinationCity?: string;
      sortColumn: string;
      sortDirection: "ASC" | "DESC";
    };

    const { sourceCity, destinationCity, sortColumn, sortDirection } = body;

    // Validate required fields
    if (!sortColumn || !sortDirection) {
      return new Response(
        JSON.stringify({ success: false, message: "Missing required fields" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Optional filters: send NULL if empty
    const sourceParam = sourceCity?.trim() || null;
    const destParam = destinationCity?.trim() || null;

    console.log("listForStation params:", {
      providerID,
      sourceParam,
      destParam,
      sortColumn,
      sortDirection,
    });

    // Call PostgreSQL function
    const result = await query(
      `
      SELECT * FROM get_unique_cities(
        $1::int,
        $2::text,
        $3::text,
        $4::text,
        $5::text
      )
      `,
      [providerID, sourceParam, destParam, sortColumn, sortDirection]
    );

    // The query helper returns { rows: [...] }
    const rows = Array.isArray(result) ? result : result.rows || [];

    return new Response(
      JSON.stringify({ success: true, data: rows }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error: any) {
    console.error("API Error:", error);
    return new Response(
      JSON.stringify({ success: false, message: error.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
