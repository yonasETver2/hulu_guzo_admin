import { query } from "@/lib/db_hulu_guzo_user";
import { CONST } from "@/tools/constants";

const defaultProviderId = CONST.transporterID.id;

// Safe value: convert empty string or undefined to null
const safe = (v) => (v === "" || v === undefined ? null : v);

export async function GET(req, { params }) {
  try {
    const providerId = safe(params.providerId) || defaultProviderId;

    const { searchParams } = new URL(req.url);
    const fromDate = safe(searchParams.get("from"));
    const toDate = safe(searchParams.get("to"));
    const rawBus = safe(searchParams.get("bus")); // comma-separated bus codes

    // ---------------- DATE FILTERS ----------------
    const dateFilterUserInfo =
      (fromDate ? `AND ui.date_departure >= '${fromDate}' ` : "") +
      (toDate ? `AND ui.date_departure <= '${toDate}' ` : "");

    const dateFilterPayment =
      (fromDate ? `AND DATE(p.payment_date) >= '${fromDate}' ` : "") +
      (toDate ? `AND DATE(p.payment_date) <= '${toDate}' ` : "");

    const dateFilterTicket =
      (fromDate ? `AND DATE(tt.tiketed_date) >= '${fromDate}' ` : "") +
      (toDate ? `AND DATE(tt.tiketed_date) <= '${toDate}' ` : "");

    // ---------------- BUS FILTER ----------------
    let busFilter = "";
    if (rawBus) {
      const busList = rawBus
        .split(",")
        .map((b) => `'${b.trim()}'`)
        .join(",");
      busFilter = `AND ui.bus_code IN (${busList})`;
    }

    // ---------------- 1️⃣ Monthly Trips ----------------
    const monthlyTripsQuery = `
      SELECT 
        YEAR(ui.date_departure) AS year,
        MONTH(ui.date_departure) AS month,
        COUNT(*) AS total
      FROM user_information ui
      WHERE ui.provider_id = ? ${dateFilterUserInfo} ${busFilter}
      GROUP BY YEAR(ui.date_departure), MONTH(ui.date_departure)
      ORDER BY YEAR(ui.date_departure), MONTH(ui.date_departure)
    `;
    const monthlyTrips = (await query(monthlyTripsQuery, [providerId])) || [];

    // ---------------- 2️⃣ Monthly Revenue ----------------
    const monthlyRevenueQuery = `
      SELECT 
        YEAR(p.payment_date) AS year,
        MONTH(p.payment_date) AS month,
        SUM(p.first_trip_payment + p.round_trip_payment) AS total
      FROM payment p
      JOIN user_information ui ON p.user_info_id = ui.user_info_id
      WHERE (p.provider_id_first_trip = ? OR p.provider_id_round_trip = ?) ${dateFilterPayment} ${busFilter}
      GROUP BY YEAR(p.payment_date), MONTH(p.payment_date)
      ORDER BY YEAR(p.payment_date), MONTH(p.payment_date)
    `;
    const monthlyRevenue =
      (await query(monthlyRevenueQuery, [providerId, providerId])) || [];

    // ---------------- 3️⃣ Payment Types ----------------
    const paymentTypesQuery = `
      SELECT p.payment_type AS type, COUNT(*) AS total
      FROM payment p
      JOIN user_information ui ON p.user_info_id = ui.user_info_id
      WHERE (p.provider_id_first_trip = ? OR p.provider_id_round_trip = ?) ${dateFilterPayment} ${busFilter}
      GROUP BY p.payment_type
    `;
    const paymentTypes =
      (await query(paymentTypesQuery, [providerId, providerId])) || [];

    // ---------------- 4️⃣ Top Routes ----------------
    const topCitiesQuery = `
      SELECT CONCAT(ui.source_city, ' → ', ui.destination_city) AS city, COUNT(*) AS total
      FROM user_information ui
      WHERE ui.provider_id = ? ${dateFilterUserInfo} ${busFilter}
      GROUP BY ui.source_city, ui.destination_city
      ORDER BY total DESC
      LIMIT 10
    `;
    const topCities = (await query(topCitiesQuery, [providerId])) || [];

    // ---------------- 5️⃣ Seat Utilization ----------------
    const seatUtilizationQuery = `
      SELECT ui.bus_code AS bus, COUNT(*) AS seats
      FROM tiket_travel tt
      JOIN user_information ui ON tt.user_info_id = ui.user_info_id
      WHERE tt.provider_id = ? ${dateFilterTicket} ${busFilter}
      GROUP BY ui.bus_code
    `;
    const seatUtilization =
      (await query(seatUtilizationQuery, [providerId])) || [];

    // ---------------- RESPONSE ----------------
    return new Response(
      JSON.stringify({
        success: true,
        provider_id: providerId,
        monthlyTrips,
        monthlyRevenue,
        paymentTypes,
        topCities,
        seatUtilization,
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Provider Stats API Error:", error);
    return new Response(
      JSON.stringify({ success: false, message: error.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
