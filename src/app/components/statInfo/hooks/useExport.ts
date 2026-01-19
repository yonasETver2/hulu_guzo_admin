"use client";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import * as XLSX from "xlsx";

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


export default function useExport(
  stats: Stats,
  fromDate: string | null,
  toDate: string | null,
  busCodes: string[]
) {
  const exportExcel = () => {
    const wb = XLSX.utils.book_new();

    const filterData = [
      ["From", fromDate || "Not Selected"],
      ["To", toDate || "Not Selected"],
      ["Bus Codes", busCodes.includes("ALL") ? "ALL" : busCodes.join(", ")],
    ];

    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(filterData), "Filters");
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(stats.monthlyTrips), "Trips");
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(stats.monthlyRevenue), "Revenue");
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(stats.paymentTypes), "Payments");
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(stats.topCities), "Top Routes");
    XLSX.utils.book_append_sheet(
      wb,
      XLSX.utils.json_to_sheet(stats.seatUtilization),
      "Seat Utilization"
    );

    XLSX.writeFile(wb, "Statistics_Report.xlsx");
  };

  const exportPDF = async () => {
    const div = document.getElementById("chart-section");
    if (!div) return;

    const canvas = await html2canvas(div);
    const img = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    pdf.setFontSize(12);

    pdf.text(`From Date: ${fromDate}`, 10, 10);
    pdf.text(`To Date: ${toDate}`, 10, 16);
    pdf.text(
      `Bus Codes: ${busCodes.includes("ALL") ? "ALL" : busCodes.join(", ")}`,
      10,
      22
    );

    const width = 190;
    const height = (canvas.height * width) / canvas.width;

    pdf.addImage(img, "PNG", 10, 30, width, height);

    pdf.save("Statistics_Report.pdf");
  };

  return { exportExcel, exportPDF };
}
