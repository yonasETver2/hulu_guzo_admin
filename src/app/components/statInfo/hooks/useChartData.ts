type StatItem = { month: number; year: number; total: number };
type PaymentType = { type: string; total: number };
type TopCity = { city: string; total: number };
type SeatUtilization = { bus: string; seats: number };

type Stats = {
  monthlyTrips: StatItem[];
  monthlyRevenue: StatItem[];
  paymentTypes: PaymentType[];
  topCities: TopCity[];
  seatUtilization: SeatUtilization[];
};

export default function useChartData(stats: Stats) {
  return {
    trips: {
      labels: stats.monthlyTrips.length
        ? stats.monthlyTrips.map((x) => `${x.month}/${x.year}`)
        : ["No Data"],
      datasets: [
        {
          label: "Trips",
          data: stats.monthlyTrips.length
            ? stats.monthlyTrips.map((x) => x.total)
            : [0],
          backgroundColor: "#5376f6",
        },
      ],
    },

    revenue: {
      labels: stats.monthlyRevenue.length
        ? stats.monthlyRevenue.map((x) => `${x.month}/${x.year}`)
        : ["No Data"],
      datasets: [
        {
          label: "Revenue",
          data: stats.monthlyRevenue.length
            ? stats.monthlyRevenue.map((x) => x.total)
            : [0],
          borderColor: "#00c853",
          backgroundColor: "rgba(0,200,83,0.3)",
        },
      ],
    },

    paymentTypes: {
      labels: stats.paymentTypes.length
        ? stats.paymentTypes.map((x) => x.type)
        : ["No Data"],
      datasets: [
        {
          label: "Payment Types",
          data: stats.paymentTypes.length
            ? stats.paymentTypes.map((x) => x.total)
            : [0],
          backgroundColor: ["#ff5252", "#40c4ff", "#ffd740", "#7e57c2"],
        },
      ],
    },

    topRoutes: {
      labels: stats.topCities.length
        ? stats.topCities.map((x) => x.city)
        : ["No Data"],
      datasets: [
        {
          label: "Top Routes",
          data: stats.topCities.length
            ? stats.topCities.map((x) => x.total)
            : [0],
          backgroundColor: "#29b6f6",
        },
      ],
    },

    seats: {
      labels: stats.seatUtilization.length
        ? stats.seatUtilization.map((x) => x.bus)
        : ["No Data"],
      datasets: [
        {
          label: "Seat Utilization",
          data: stats.seatUtilization.length
            ? stats.seatUtilization.map((x) => x.seats)
            : [0],
          backgroundColor: "#ff9800",
        },
      ],
    },
  };
}
