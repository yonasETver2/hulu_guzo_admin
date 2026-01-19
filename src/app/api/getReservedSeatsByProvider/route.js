// /api/getReservedSeatsByProvider.js
import { query } from "@/lib/db_hulu_guzo_user";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const { sortColumn = "TripDate", sortDirection = "asc" } = body;

    const result = await query(
      "CALL GetAllReservedSeatsByProviderSorted(?, ?, ?)",
      [providerID, sortColumn, sortDirection]
    );

    // Safely extract rows
    const rows =
      Array.isArray(result) && Array.isArray(result[0]) ? result[0] : [];

    return new Response(JSON.stringify({ success: true, data: rows }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("API Error:", error);
    return new Response(
      JSON.stringify({ success: false, message: error.message, data: [] }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}

