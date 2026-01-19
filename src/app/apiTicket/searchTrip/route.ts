import { query } from "@/lib/db_hulu_guzo_user";
import { CONST } from "@/tools/constants";

const provider_id = CONST.transporterID.id;

interface TripRequestBody {
  sourceCityFirst?: string | null;
  destinationCityFirst?: string | null;
  tripTypeFirst?: string;
  dateFirst?: string | null;
  passengerCountFirst?: number | null;
  sourceCityRound?: string | null;
  destinationCityRound?: string | null;
  dateRound?: string | null;
  passengerCountRound?: number | null;
}

export async function POST(request: Request) {
  try {
    const body: TripRequestBody = await request.json();

    const {
      sourceCityFirst = null,
      destinationCityFirst = null,
      tripTypeFirst = "one-way",
      dateFirst = null,
      passengerCountFirst = null,
      sourceCityRound = null,
      destinationCityRound = null,
      dateRound = null,
      passengerCountRound = null,
    } = body;

    // Validate required fields
    if (
      !sourceCityFirst ||
      !destinationCityFirst ||
      !dateFirst ||
      !passengerCountFirst
    ) {
      return new Response(
        JSON.stringify({ message: "Missing required fields for first trip" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Prepare parameters
    const params = [
      sourceCityFirst,
      destinationCityFirst,
      dateFirst,
      passengerCountFirst,
      sourceCityRound,
      destinationCityRound,
      dateRound,
      passengerCountRound,
      provider_id,
    ];

    // Call stored procedure
    const queryResult = await query(
      "CALL GetTripOptionsByProvider(?, ?, ?, ?, ?, ?, ?, ?, ?)",
      params
    );

    // Force TypeScript to see trips as an array
    const trips: any[] =
      Array.isArray(queryResult) && Array.isArray(queryResult[0])
        ? queryResult[0]
        : [];

    // Group trips by provider_id and trip_type
    const result: Record<string, Record<string, any[]>> = {};
    trips.forEach((trip) => {
      const providerId = trip.provider_id;
      const tripType = trip.trip_type;

      if (!result[providerId]) result[providerId] = {};
      if (!result[providerId][tripType]) result[providerId][tripType] = [];

      result[providerId][tripType].push(trip);
    });

    return new Response(JSON.stringify(result), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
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
