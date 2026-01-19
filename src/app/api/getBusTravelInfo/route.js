import { NextResponse } from "next/server";
import { query } from "@/lib/db_hulu_guzo_user";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

export async function POST(req) {
  try {
    const body = await req.json();
    let {
      bus_code,
      source_city,
      destination_city,
      date,
      time,
      sort_column,
      sort_direction,
    } = body;

    if (!bus_code || !source_city || !destination_city || !date || !time) {
      return NextResponse.json(
        {
          success: false,
          error:
            "bus_code, source_city, destination_city, date, and time are required",
        },
        { status: 400 }
      );
    }

    // --- Convert date to local YYYY-MM-DD ---
    const localDate = new Date(date);
    const formattedDate = localDate.toISOString().split("T")[0]; // YYYY-MM-DD

    // --- Convert time from AM/PM to HH:MM:SS ---
    let formattedTime = time;
    if (/AM|PM/i.test(time)) {
      const [t, modifier] = time.split(" ");
      let [hours, minutes] = t.split(":").map(Number);
      if (modifier.toUpperCase() === "PM" && hours < 12) hours += 12;
      if (modifier.toUpperCase() === "AM" && hours === 12) hours = 0;
      formattedTime = `${hours.toString().padStart(2, "0")}:${minutes
        .toString()
        .padStart(2, "0")}:00`;
    }

    // --- Default sorting if not provided ---
    const sortColumn = sort_column || "full_name";
    const sortDirection =
      sort_direction?.toUpperCase() === "DESC" ? "DESC" : "ASC";

    // --- Call stored procedure with all 8 parameters ---
    const results = await query(
      "CALL GetBusTravelInfo(?, ?, ?, ?, ?, ?, ?, ?)",
      [
        providerID,
        bus_code,
        source_city,
        destination_city,
        formattedDate,
        formattedTime,
        sortColumn,
        sortDirection,
      ]
    );

    const data = Array.isArray(results) ? results[0] : results;

    return NextResponse.json({
      success: true,
      message: "Bus travel info fetched successfully",
      data,
    });
  } catch (error) {
    console.error("Request processing error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch bus travel info" },
      { status: 500 }
    );
  }
}
