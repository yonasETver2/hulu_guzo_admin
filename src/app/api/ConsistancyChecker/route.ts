// app/api/consistency-checker/route.ts
import { NextResponse } from "next/server";
import { query } from "@/lib/db_hulu_guzo";
import { CONST } from "@/tools/constants";

const provider_id = CONST.transporterID.id;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { type } = body;

    if (!type) {
      return NextResponse.json({ success: false, error: "Missing check type" }, { status: 400 });
    }

    let sql = "";

    // Helper aliases for provider filter
    const providerFilterAssignBus = provider_id ? `AND ab.provider_id = ${provider_id}` : "";
    const providerFilterRegisterBus = provider_id ? `AND b.provider_id = ${provider_id}` : "";
    const providerFilterDriver = provider_id ? `AND d.provider_id = ${provider_id}` : "";
    const providerFilterSupportive = provider_id ? `AND s.provider_id = ${provider_id}` : "";

    switch (type) {
      // 1️⃣ Driver assigned to multiple routes same date
      case "driverConflicts":
        sql = `
          SELECT 
            d.driver_id,
            d.first_name || ' ' || d.middel_name || ' ' || d.last_name AS driver_name,
            TO_CHAR(dt.date_assign, 'DD/MM/YYYY') AS date_assign,
            STRING_AGG(DISTINCT ab.assign_bus_id::text, ',') AS assigned_routes,
            STRING_AGG(DISTINCT ab.source_city || '->' || ab.destination_city, ' | ') AS routes
          FROM assign_bus ab
          JOIN date_time_assign dt ON dt.assign_bus_id = ab.assign_bus_id
          JOIN driver d ON d.driver_id = ab.driver_id
          WHERE ab.driver_id IS NOT NULL
            ${providerFilterAssignBus}
          GROUP BY d.driver_id, dt.date_assign
          HAVING COUNT(DISTINCT ab.assign_bus_id) > 1;
        `;
        break;

      // 2️⃣ Supportive staff conflicts
      case "supportiveConflicts":
        sql = `
          SELECT 
            s.supportive_id,
            s.first_name || ' ' || s.middel_name || ' ' || s.last_name AS supportive_name,
            TO_CHAR(dt.date_assign, 'DD/MM/YYYY') AS date_assign,
            STRING_AGG(DISTINCT ab.assign_bus_id::text, ',') AS assigned_routes,
            STRING_AGG(DISTINCT ab.source_city || '->' || ab.destination_city, ' | ') AS routes
          FROM assign_bus ab
          JOIN date_time_assign dt ON dt.assign_bus_id = ab.assign_bus_id
          JOIN supportive_staff s ON s.supportive_id = ab.supportive_id
          WHERE ab.supportive_id IS NOT NULL
            ${providerFilterAssignBus}
          GROUP BY s.supportive_id, dt.date_assign
          HAVING COUNT(DISTINCT ab.assign_bus_id) > 1;
        `;
        break;

      // 3️⃣ Bus scheduled on multiple routes same date/time
      case "busTimeConflicts":
        sql = `
          SELECT 
            b.bus_id,
            b.bus_code,
            TO_CHAR(dt1.date_assign, 'DD/MM/YYYY') AS date_assign,
            TO_CHAR(dt1.time_assign, 'HH12:MI AM') AS time_assign,
            TO_CHAR(dt2.date_assign, 'DD/MM/YYYY') AS conflict_date,
            TO_CHAR(dt2.time_assign, 'HH12:MI AM') AS conflict_time,
            ab1.assign_bus_id AS assign_id_1,
            ab2.assign_bus_id AS assign_id_2,
            ab1.source_city || '->' || ab1.destination_city AS route_1,
            ab2.source_city || '->' || ab2.destination_city AS route_2
          FROM register_bus b
          JOIN assign_bus ab1 ON ab1.bus_id = b.bus_id
          JOIN date_time_assign dt1 ON dt1.assign_bus_id = ab1.assign_bus_id
          JOIN assign_bus ab2 ON ab2.bus_id = b.bus_id
          JOIN date_time_assign dt2 ON dt2.assign_bus_id = ab2.assign_bus_id
          WHERE ab1.assign_bus_id <> ab2.assign_bus_id
            AND ABS(EXTRACT(EPOCH FROM ((dt2.date_assign + dt2.time_assign) - (dt1.date_assign + dt1.time_assign))) / 60) < 240
            ${providerFilterRegisterBus}
          ORDER BY b.bus_id;
        `;
        break;

      // 4️⃣ Duplicate driver license
      case "driverLicenseDup":
        sql = `
          SELECT 
            driver_licence,
            COUNT(*) AS count,
            STRING_AGG(d.first_name || ' ' || d.middel_name || ' ' || d.last_name, ' | ') AS driver_names
          FROM driver d
          WHERE driver_licence IS NOT NULL
            ${providerFilterDriver}
          GROUP BY driver_licence
          HAVING COUNT(*) > 1;
        `;
        break;

      // 5️⃣ Duplicate national ID
      case "nationalIDDup":
        sql = `
          SELECT 
            'driver' AS table_name,
            national_id,
            COUNT(*) AS count,
            STRING_AGG(d.first_name || ' ' || d.middel_name || ' ' || d.last_name, ' | ') AS full_names
          FROM driver d
          WHERE national_id IS NOT NULL
            ${providerFilterDriver}
          GROUP BY national_id
          HAVING COUNT(*) > 1

          UNION ALL

          SELECT 
            'supportive_staff' AS table_name,
            national_id,
            COUNT(*) AS count,
            STRING_AGG(s.first_name || ' ' || s.middel_name || ' ' || s.last_name, ' | ') AS full_names
          FROM supportive_staff s
          WHERE national_id IS NOT NULL
            ${providerFilterSupportive}
          GROUP BY national_id
          HAVING COUNT(*) > 1;
        `;
        break;

      // 6️⃣ Staff assigned before hire date
      case "assignBeforeHire":
        sql = `
          SELECT 
            d.driver_id,
            d.first_name || ' ' || d.last_name AS staff_name,
            ab.assign_bus_id,
            dt.date_assign,
            d.date_of_hired
          FROM assign_bus ab
          JOIN date_time_assign dt ON dt.assign_bus_id = ab.assign_bus_id
          JOIN driver d ON d.driver_id = ab.driver_id
          WHERE dt.date_assign < d.date_of_hired
            ${providerFilterAssignBus}

          UNION ALL

          SELECT 
            s.supportive_id,
            s.first_name || ' ' || s.last_name AS staff_name,
            ab.assign_bus_id,
            dt.date_assign,
            s.date_of_hired
          FROM assign_bus ab
          JOIN date_time_assign dt ON dt.assign_bus_id = ab.assign_bus_id
          JOIN supportive_staff s ON s.supportive_id = ab.supportive_id
          WHERE dt.date_assign < s.date_of_hired
            ${providerFilterAssignBus};
        `;
        break;

      // 7️⃣ Bus seat count mismatch
      case "busSeatMismatch":
        sql = `
          SELECT 
            b.bus_id,
            b.bus_code,
            b.passenger_seats AS bus_passenger_seats,
            COUNT(bs.bus_seat_id) AS seat_count_in_table
          FROM register_bus b
          LEFT JOIN bus_category bc
            ON bc.bus_category_id = b.bus_category_id
            AND bc.provider_id = b.provider_id
          LEFT JOIN bus_seat bs
            ON bs.bus_category_id = bc.bus_category_id
            AND bs.provider_id = bc.provider_id
          WHERE 1=1
            ${providerFilterRegisterBus}
          GROUP BY b.bus_id, b.bus_code, b.passenger_seats
          HAVING b.passenger_seats <> COUNT(bs.bus_seat_id)
          ORDER BY b.bus_code;
        `;
        break;

      // 8️⃣ Duplicate plate number or bus code
      case "busDupPlateCode":
        sql = `
          SELECT plate_number, COUNT(*) AS cnt
          FROM register_bus b
          WHERE plate_number IS NOT NULL
            ${providerFilterRegisterBus}
          GROUP BY plate_number
          HAVING COUNT(*) > 1

          UNION ALL

          SELECT bus_code, COUNT(*) AS cnt
          FROM register_bus b
          WHERE bus_code IS NOT NULL
            ${providerFilterRegisterBus}
          GROUP BY bus_code
          HAVING COUNT(*) > 1;
        `;
        break;

      default:
        return NextResponse.json({ success: false, error: "Invalid check type" }, { status: 400 });
    }

    const result = await query(sql);

    return NextResponse.json({ success: true, count: result.rows.length, data: result.rows });
  } catch (error: any) {
    console.error("Consistency Checker Error:", error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
