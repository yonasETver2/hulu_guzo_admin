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
      return NextResponse.json({ success: false, error: "Missing check type" });
    }

    let sql = "";

    switch (type) {
      // 1) Driver assigned to multiple routes same date
      case "driverConflicts":
        sql = `
          SELECT d.driver_id,
            CONCAT(d.first_name, ' ', d.middel_name, ' ', d.last_name) AS driver_name,
            DATE_FORMAT(dt.date_assign, '%d/%m/%Y') as date_assign,
            GROUP_CONCAT(DISTINCT ab.assign_bus_id) AS assigned_routes,
            GROUP_CONCAT(DISTINCT CONCAT(ab.source_city, '->', ab.destination_city) SEPARATOR ' | ') AS routes
          FROM assign_bus ab
          JOIN date_time_assign dt ON dt.assign_bus_id = ab.assign_bus_id
          JOIN driver d ON d.driver_id = ab.driver_id
          WHERE ab.driver_id IS NOT NULL
            ${provider_id ? `AND ab.provider_id = ${provider_id}` : ""}
          GROUP BY d.driver_id, dt.date_assign
          HAVING COUNT(DISTINCT ab.assign_bus_id) > 1
        `;
        break;

      // 2) Supportive staff conflicts
      case "supportiveConflicts":
        sql = `
          SELECT s.supportive_id,
            CONCAT(s.first_name, ' ', s.middel_name, ' ', s.last_name) AS supportive_name,
            DATE_FORMAT(dt.date_assign , '%d/%m/%Y') as date_assign ,
            GROUP_CONCAT(DISTINCT ab.assign_bus_id) AS assigned_routes,
            GROUP_CONCAT(DISTINCT CONCAT(ab.source_city,'->',ab.destination_city) SEPARATOR ' | ') AS routes
          FROM assign_bus ab
          JOIN date_time_assign dt ON dt.assign_bus_id = ab.assign_bus_id
          JOIN supportive_staff s ON s.supportive_id = ab.supportive_id
          WHERE ab.supportive_id IS NOT NULL
            ${provider_id ? `AND ab.provider_id = ${provider_id}` : ""}
          GROUP BY s.supportive_id, dt.date_assign
          HAVING COUNT(DISTINCT ab.assign_bus_id) > 1
        `;
        break;

      // 3) Bus scheduled on multiple routes same date/time
      case "busTimeConflicts":
        sql = `
          SELECT 
    b.bus_id,
    b.bus_code,
    DATE_FORMAT(dt1.date_assign, '%d/%m/%Y') AS date_assign,
    DATE_FORMAT(dt1.time_assign, '%h:%i %p') AS time_assign,
    DATE_FORMAT(dt2.date_assign, '%d/%m/%Y') AS conflict_date,
    DATE_FORMAT( dt2.time_assign, '%h:%i %p') AS conflict_time,
    ab1.assign_bus_id AS assign_id_1,
    ab2.assign_bus_id AS assign_id_2,
    CONCAT(ab1.source_city,'->',ab1.destination_city) AS route_1,
    CONCAT(ab2.source_city,'->',ab2.destination_city) AS route_2
FROM register_bus b
JOIN assign_bus ab1 ON ab1.bus_id = b.bus_id
JOIN date_time_assign dt1 ON dt1.assign_bus_id = ab1.assign_bus_id

JOIN assign_bus ab2 ON ab2.bus_id = b.bus_id
JOIN date_time_assign dt2 ON dt2.assign_bus_id = ab2.assign_bus_id

WHERE ab1.assign_bus_id <> ab2.assign_bus_id
  AND ABS(
        TIMESTAMPDIFF(
            MINUTE,
            CONCAT(dt1.date_assign, ' ', dt1.time_assign),
            CONCAT(dt2.date_assign, ' ', dt2.time_assign)
        )
      ) < 240
  ${provider_id ? `AND b.provider_id = ${provider_id}` : ""}
ORDER BY b.bus_id;

        `;
        break;

      // 4) Duplicate driver license
      case "driverLicenseDup":
        sql = `
          SELECT 
    driver_licence,
    COUNT(*) AS count,
    GROUP_CONCAT(CONCAT(first_name, ' ', middel_name, ' ', last_name) SEPARATOR ' | ') AS driver_names
FROM driver
WHERE 1=1
    ${provider_id ? `AND provider_id = ${provider_id}` : ""}
GROUP BY driver_licence
HAVING COUNT(*) > 1;

        `;
        break;

      // 5) Duplicate supportive staff national ID
      case "nationalIDDup":
        sql = `
          SELECT 
    'driver' AS table_name,
    national_id,
    COUNT(*) AS count,
    GROUP_CONCAT(CONCAT(first_name, ' ', middel_name, ' ', last_name) SEPARATOR ' | ') AS full_names
FROM driver
WHERE national_id IS NOT NULL
    ${provider_id ? `AND provider_id = ${provider_id}` : ""}
GROUP BY national_id
HAVING COUNT(*) > 1

UNION ALL

SELECT 
    'supportive_staff' AS table_name,
    national_id,
    COUNT(*) AS count,
    GROUP_CONCAT(CONCAT(first_name, ' ', middel_name, ' ', last_name) SEPARATOR ' | ') AS full_names
FROM supportive_staff
WHERE national_id IS NOT NULL
    ${provider_id ? `AND provider_id = ${provider_id}` : ""}
GROUP BY national_id
HAVING COUNT(*) > 1;

        `;
        break;

      // 6) Staff assigned before hire date
      case "assignBeforeHire":
        sql = `
          SELECT d.driver_id, CONCAT(d.first_name,' ',d.last_name) AS driver_name,
                 ab.assign_bus_id, dt.date_assign, d.date_of_hired
          FROM assign_bus ab
          JOIN date_time_assign dt ON dt.assign_bus_id = ab.assign_bus_id
          JOIN driver d ON d.driver_id = ab.driver_id
          WHERE dt.date_assign < d.date_of_hired
            ${provider_id ? `AND ab.provider_id = ${provider_id}` : ""}
          UNION ALL
          SELECT s.supportive_id, CONCAT(s.first_name,' ',s.last_name) AS supportive_name,
                 ab.assign_bus_id, dt.date_assign, s.date_of_hired
          FROM assign_bus ab
          JOIN date_time_assign dt ON dt.assign_bus_id = ab.assign_bus_id
          JOIN supportive_staff s ON s.supportive_id = ab.supportive_id
          WHERE dt.date_assign < s.date_of_hired
            ${provider_id ? `AND ab.provider_id = ${provider_id}` : ""}
        `;
        break;

      // 7) Bus seat count mismatch (check only for assigned buses)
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
    ${provider_id ? `AND b.provider_id = ${provider_id}` : ""}
GROUP BY b.bus_id, b.bus_code, b.passenger_seats
HAVING b.passenger_seats <> COUNT(bs.bus_seat_id);

  `;
        break;

      // 8) Duplicate plate number or bus code
      case "busDupPlateCode":
        sql = `
          SELECT plate_number, COUNT(*) AS cnt
          FROM register_bus
          WHERE 1=1
            ${provider_id ? `AND provider_id = ${provider_id}` : ""}
          GROUP BY plate_number
          HAVING COUNT(*) > 1
          UNION ALL
          SELECT bus_code, COUNT(*) AS cnt
          FROM register_bus
          WHERE 1=1
            ${provider_id ? `AND provider_id = ${provider_id}` : ""}
          GROUP BY bus_code
          HAVING COUNT(*) > 1
        `;
        break;

      default:
        return NextResponse.json({
          success: false,
          error: "Invalid check type",
        });
    }

    const result = await query(sql);
    return NextResponse.json({ success: true, data: result });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 400 }
    );
  }
}
