// src/app/api/stats/[providerId]/stats/route.js
import { query } from "@/lib/db_hulu_guzo_user";
import { CONST } from "@/tools/constants";

const defaultProviderId = CONST.transporterID.id;

// Convert empty or undefined values to null
const safe = (v) => (v === "" || v === undefined ? null : v);

// Ensure we always get an array from query()
const getRows = (result) => {
  if (!result) return [];
  if (Array.isArray(result)) return result;
  if (Array.isArray(result.rows)) return result.rows;
  return [];
};

// Convert numeric fields coming from Neon (string → number)
const toNumber = (v) => (v === null || v === undefined ? 0 : Number(v));

export async function GET(req, { params }) {
  try {
    const resolvedParams = await params;
    const providerId = safe(resolvedParams.providerId) || defaultProviderId;

    const { searchParams } = new URL(req.url);
    const fromDate = safe(searchParams.get("from"));
    const toDate = safe(searchParams.get("to"));
    const rawBus = safe(searchParams.get("bus"));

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
    EXTRACT(YEAR FROM ui.date_departure)::INT AS year,
    EXTRACT(MONTH FROM ui.date_departure)::INT AS month,
    COUNT(DISTINCT ui.user_info_id) AS total
  FROM user_information ui
  JOIN payment p ON p.user_info_id = ui.user_info_id
  WHERE (p.provider_id_first_trip = $1 OR p.provider_id_round_trip = $1)
  ${dateFilterUserInfo}
  ${busFilter}
  GROUP BY year, month
  ORDER BY year, month
`;

    const monthlyTrips = getRows(
      await query(monthlyTripsQuery, [providerId]),
    ).map((r) => ({
      year: toNumber(r.year),
      month: toNumber(r.month),
      total: toNumber(r.total),
    }));

    // ---------------- 2️⃣ Monthly Revenue ----------------
    const monthlyRevenueQuery = `
  SELECT
    EXTRACT(YEAR FROM p.payment_date)::INT AS year,
    EXTRACT(MONTH FROM p.payment_date)::INT AS month,
    SUM(COALESCE(p.first_trip_payment, 0) + COALESCE(p.round_trip_payment, 0))::INT AS total
  FROM payment p
  WHERE (p.provider_id_first_trip = $1 OR p.provider_id_round_trip = $1)
  ${dateFilterPayment}
  GROUP BY year, month
  ORDER BY year, month
`;

    const monthlyRevenue = getRows(
      await query(monthlyRevenueQuery, [providerId]),
    ).map((r) => ({
      year: toNumber(r.year),
      month: toNumber(r.month),
      total: toNumber(r.total),
    }));

    // ---------------- 3️⃣ Payment Types ----------------
    const paymentTypesQuery = `
      SELECT p.payment_type AS type, COUNT(*) AS total
      FROM payment p
      JOIN user_information ui ON p.user_info_id = ui.user_info_id
      WHERE (p.provider_id_first_trip = $1 OR p.provider_id_round_trip = $1)
      ${dateFilterPayment}
      ${busFilter}
      GROUP BY p.payment_type
    `;

    const paymentTypes = getRows(
      await query(paymentTypesQuery, [providerId]),
    ).map((r) => ({
      type: r.type,
      total: toNumber(r.total),
    }));

    // ---------------- 4️⃣ Top Routes ----------------
    const topCitiesQuery = `
      SELECT CONCAT(ui.source_city, ' → ', ui.destination_city) AS city, COUNT(*) AS total
      FROM user_information ui
      WHERE ui.provider_id = $1
      ${dateFilterUserInfo}
      ${busFilter}
      GROUP BY ui.source_city, ui.destination_city
      ORDER BY total DESC
      LIMIT 10
    `;

    const topCities = getRows(await query(topCitiesQuery, [providerId])).map(
      (r) => ({
        city: r.city,
        total: toNumber(r.total),
      }),
    );

    // ---------------- 5️⃣ Seat Utilization ----------------
    const seatUtilizationQuery = `
      SELECT ui.bus_code AS bus, COUNT(*) AS seats
      FROM tiket_travel tt
      JOIN user_information ui ON tt.user_info_id = ui.user_info_id
      WHERE tt.provider_id = $1
      ${dateFilterTicket}
      ${busFilter}
      GROUP BY ui.bus_code
    `;

    const seatUtilization = getRows(
      await query(seatUtilizationQuery, [providerId]),
    ).map((r) => ({
      bus: r.bus,
      seats: toNumber(r.seats),
    }));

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
      },
    );
  } catch (error) {
    console.error("Provider Stats API Error:", error);
    return new Response(
      JSON.stringify({ success: false, message: error.message }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}
