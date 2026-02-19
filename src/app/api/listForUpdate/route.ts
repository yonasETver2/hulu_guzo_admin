// File: /src/app/api/listForUpdate/route.ts
import { query } from "@/lib/db_hulu_guzo"; // PostgreSQL helper
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

// Helper: format date to YYYY-MM-DD
function formatDate(date: string | Date) {
  if (!date) return null;
  // If it's already a string like "2026-02-28T21:00:00.000Z", slice first 10 chars
  if (typeof date === "string") return date.slice(0, 10);

  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0"); // months are 0-indexed
  const year = d.getFullYear();
  return `${year}-${month}-${day}`;
}

// Automatically format all date/timestamp columns in a row
function formatRowDates(row: Record<string, any>) {
  const newRow: Record<string, any> = {};
  for (const key in row) {
    if (row[key] instanceof Date || /\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(row[key])) {
      newRow[key] = formatDate(row[key]);
    } else {
      newRow[key] = row[key];
    }
  }
  return newRow;
}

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

    const { startDate, endDate, sourceCity, destinationCity, sortColumn, sortDirection } = body;

    if (!startDate || !endDate || !sortColumn || !sortDirection) {
      return new Response(
        JSON.stringify({ success: false, message: "Missing required fields" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const result = await query(
      `SELECT * FROM get_bus_assignments_by_date_range_and_sort($1::int, $2::date, $3::date, $4::text, $5::text, $6::text, $7::text)`,
      [providerID, startDate, endDate, sourceCity || "", destinationCity || "", sortColumn, sortDirection]
    );

    const rows = (result.rows || []).map(formatRowDates);

    return new Response(JSON.stringify({ success: true, data: rows }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: any) {
    console.error("API Error:", error);
    return new Response(
      JSON.stringify({ success: false, message: error.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
