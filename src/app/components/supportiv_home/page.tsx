// ---------------------------
// pages/supportive/index.tsx
// ---------------------------
"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useGlobalState } from "@/app/globalContext/GlobalState";
import Dropdown from "./Dropdown";
import SortMenu from "./SortMenu";
import Filters from "./Filters";
import QRScannerModal from "./QRScannerModal";
import SeatList from "./SeatList";
import StatsHeader from "./StatsHeader";
import { useSupportive } from "./useSupportive";
import { convertDateToDbFormat, convertToDbTime } from "./dateUtils";
import { CONST } from "../../../tools/constants";
import ActionButtons from "@/app/ticketComponents/commonComponent/TopActionBar/ActionButtons";
import Link from "next/link";

export default function SupportiveHome() {
  const { status } = useGlobalState();
  const { data: session } = useSession();
  const router = useRouter();

  const supportive = useSupportive(session, status);

  const {
    isOpenFilter,
    setIsOpenFilter,
    checkInOptions,
    stationOptions,
    showScanner,
    setShowScanner,
    ticketMessage,
    setTicketMessage,
    isOpenSort,
    setIsOpenSort,
    manualTicket,
    setManualTicket,
    manualLoading,
    setManualLoading,
    sortConfig,
    setSortConfig,
    reservedSeats,
    setReservedSeats,
    filtersExtra,
    setFiltersExtra,
    filters,
    setFilters,
    busCodes,
    sourceCities,
    destinationCities,
    dates,
    times,
  } = supportive as any;

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const dbDate = filters.date ? convertDateToDbFormat(filters.date) : "";
  const dbTime = filters.time ? convertToDbTime(filters.time) : "";
  const currentUserSupportiveId = session?.user?.supportive_id;
  const [isAllowed, setIsAllowed] = useState(false);

  // check assigned
  useEffect(() => {
    const fetchSupportiveCheck = async () => {
      const busCode = filters.bus_code?.trim();
      const sourceCity = filters.source_city?.trim();
      const destinationCity = filters.destination_city?.trim();
      const tripDate = dbDate?.trim();
      const tripTime = dbTime?.trim();
      const supportiveId = currentUserSupportiveId;

      if (
        !busCode ||
        !sourceCity ||
        !destinationCity ||
        !tripDate ||
        !tripTime ||
        !supportiveId
      ) {
        setIsAllowed(false);
        return;
      }

      try {
        const res = await fetch("/api/isUserAssigned", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            bus_code: busCode,
            source_city: sourceCity,
            destination_city: destinationCity,
            date: tripDate,
            trip_time: tripTime,
            supportive_id: supportiveId,
          }),
        });
        const data = await res.json();
        if (data.success) setIsAllowed(true);
        else {
          alert(data.message);
          setIsAllowed(false);
        }
      } catch (err) {
        console.error(err);
        alert("Something went wrong while checking assignment.");
        setIsAllowed(false);
      }
    };

    fetchSupportiveCheck();
  }, [filters, dbDate, dbTime, currentUserSupportiveId]);

  // fetch reserved seats
  useEffect(() => {
    if (!isAllowed) return;
    const fetchData = async () => {
      try {
        const res = await fetch("/api/getReservedSeatDetailsForSupportive", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            bus_code: filters.bus_code,
            source_city: filters.source_city,
            destination_city: filters.destination_city,
            date: dbDate,
            trip_time: dbTime,
            sort_column: sortConfig.column,
            sort_direction: sortConfig.direction,
            check_in: filtersExtra.Checked,
            station: filtersExtra.station,
          }),
        });
        const data = await res.json();
        if (data.success) {
          setReservedSeats(data.data);
          const uniqueCheckIn = Array.from(
            new Set(
              data.data.map((seat: any) => seat.travel_status).filter(Boolean)
            )
          );
          setFiltersExtra((prev: any) => prev); // keep
          (supportive as any).setCheckInOptions?.(uniqueCheckIn);
          const uniqueStations = Array.from(
            new Set(
              data.data.map((seat: any) => seat.bording_station).filter(Boolean)
            )
          );
          (supportive as any).setStationOptions?.(uniqueStations);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, [isAllowed, filters, dbDate, dbTime, sortConfig, filtersExtra]);

  const handleSort = (column: string) => {
    setSortConfig((prev: any) => ({
      column,
      direction:
        prev.column === column && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const handleSelect = (field: string, value: string) => {
    if (field === "date") {
      const selectedDate = new Date(value);
      const today = new Date();
      const tomorrow = new Date();
      today.setHours(0, 0, 0, 0);
      tomorrow.setHours(0, 0, 0, 0);
      tomorrow.setDate(today.getDate() + 1);
      selectedDate.setHours(0, 0, 0, 0);
      const isBeforeToday = selectedDate < today;
      const isAfterTomorrow = selectedDate > tomorrow;
      if (isBeforeToday || isAfterTomorrow) {
        alert(
          status.setting?.lang === "en"
            ? "❌ You can only select today's date or one day after."
            : "❌ መምረጥ የሚችሉት ዛሬን ወይም ከዛሬ በኋላ አንድ ቀን ብቻ ነው።"
        );
        return;
      }
    }

    setFilters((prev: any) => ({ ...prev, [field]: value }));
  };

  const handleFilterChange = (key: string, value: string) => {
    setFiltersExtra((prev: any) => ({ ...prev, [key]: value }));
  };

  const handleQrClick = () => setShowScanner(true);

  const handleScan = async (data: string | null) => {
    if (!isAllowed) {
      alert(
        `❌ ${
          status.setting?.lang === "en"
            ? "You are not allowed to check tickets."
            : "እርሶ ቲከት ማረጋገጥ አልተፈቀደሎትም"
        } `
      );
      return;
    }
    if (!data) return;

    try {
      const response = await fetch("/api/scanTiketQRCode", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tiket_number: data,
          provider_id: CONST.transporterID.id,
          source_city: filters.source_city,
          destination_city: filters.destination_city,
          trip_date: dbDate,
          trip_time: dbTime,
        }),
      });
      const resData = await response.json();
      if (resData.success) {
        setTicketMessage(`✅ Ticket valid: ${resData.data[0].full_name}`);
        sessionStorage.setItem("qrData", JSON.stringify(resData));
        router.push(
          `/pages/scan_qr?data=${encodeURIComponent(JSON.stringify(resData))}`
        );
      } else
        setTicketMessage(
          `❌ ${
            status.setting?.lang === "en"
              ? "Invalid or unmatched ticket."
              : "የተሳሳተ ወይም የማይገናኝ ቲኬት።"
          }`
        );
    } catch (err) {
      console.error(err);
      setTicketMessage(
        `🚨 ${
          status.setting?.lang === "en"
            ? "Unable to verify ticket."
            : "ቲኬቱን ማረጋገጥ አልተቻለም።"
        }`
      );
    }
  };

  const handleManualCheck = async () => {
    if (!isAllowed) {
      alert(
        `❌ ${
          status.setting?.lang === "en"
            ? "You are not allowed to check tickets."
            : "እርሶ ቲከት ማረጋገጥ አልተፈቀደሎትም"
        } `
      );
      return;
    }
    if (!manualTicket.trim()) {
      alert(
        `${
          status.setting?.lang === "en"
            ? "Please enter a ticket number."
            : "እባኮ የቲከት ቁትር ያስገቡ"
        }`
      );
      return;
    }
    setManualLoading(true);
    try {
      const response = await fetch("/api/scanTiketQRCode", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tiket_number: manualTicket,
          provider_id: CONST.transporterID.id,
          source_city: filters.source_city,
          destination_city: filters.destination_city,
          trip_date: dbDate,
          trip_time: dbTime,
        }),
      });
      const result = await response.json();
      if (result.success) {
        sessionStorage.setItem("qrData", JSON.stringify(result));
        router.push(
          `/pages/scan_qr?data=${encodeURIComponent(JSON.stringify(result))}`
        );
      } else
        alert(
          `❌ ${
            status.setting?.lang === "en"
              ? " Invalid or unmatched ticket number."
              : "የተሳሳተ ወይም የማይመሳሰል የቲኬት ቁጥር"
          }`
        );
    } catch (err) {
      console.error(err);
      alert(
        `🚨 ${
          status.setting?.lang === "en"
            ? "Unable to verify ticket."
            : "ቲኬቱን ማረጋገጥ አልተቻለም"
        }`
      );
    } finally {
      setManualLoading(false);
    }
  };

  // derived data
  const totalSeats = reservedSeats.length;
  const checkedSeats = reservedSeats.filter(
    (seat: any) => seat.travel_status?.toLowerCase() === "checked"
  ).length;
  const waitStations: Record<string, number> = {};
  reservedSeats.forEach((seat: any) => {
    if (
      seat.travel_status?.toLowerCase() !== "checked" ||
      (seat.travel_status?.toLowerCase() === "checked" && seat.bording_station)
    ) {
      const key = (seat.bording_station || "").slice(0, 2).toUpperCase();
      if (!key) return;
      waitStations[key] = (waitStations[key] || 0) + 1;
    }
  });
  const firstStations = Object.entries(waitStations).slice(0, 5) as [
    string,
    number
  ][];

  const isAllSelected = !(
    filters.bus_code === "" &&
    filters.source_city === "" &&
    filters.destination_city === "" &&
    dbDate === "" &&
    dbTime === ""
  );

  const filterItems = [
    {
      option: status.setting?.lang === "en" ? "Check Status" : "ማረጋገጥ",
      bedType: checkInOptions.map((ci: string) => ({ Checked: ci })),
    },
    {
      option: status.setting?.lang === "en" ? "Station" : "መሳፈሪያ",
      noBed: stationOptions.map((st: string) => ({ setaId: st })),
    },
  ];

  return (
    <div>
      <div
        className={`sticky top-16 sm:top-17 ${
          status.setting?.theme === "light" ? "bg-gray-50" : "bg-gray-700"
        }`}
      >
        {/* Top menu */}
        <div className="flex justify-center px-4">
          <div className="w-full md:w-[920px] space-y-3">
            <div className="flex justify-between items-center">
              <div className="flex space-x-2">
                <Link
                  className="bg-[#6654f9] hover:bg-[#6754f9ce] px-2 py-0.5 text-white rounded-md cursor-pointer"
                  href="../../tiketPages/home"
                >
                  <p>{status.setting?.lang === "en" ? "Tiket" : "ትኬት"}</p>
                </Link>
                <ActionButtons status={status} />
              </div>
              <div className="flex items-center space-x-2 pt-2">
                <div className="flex items-center w-full">
                  <div>
                    <SortMenu
                      isOpen={isOpenSort}
                      toggle={() => setIsOpenSort(!isOpenSort)}
                      sortConfig={sortConfig}
                      onSort={handleSort}
                    />
                  </div>
                </div>
                <div className="flex space-x-4 justify-between">
                  <div>
                    <div
                      className={`flex justify-between items-center border border-gray-400 px-2 pr-3 rounded-md w-40 ${
                        status.setting?.theme === "light"
                          ? "bg-gray-50"
                          : "bg-gray-700"
                      }`}
                    >
                      <p>{status.setting?.lang === "en" ? "Filter" : "ንጠላ"}</p>
                      <Image
                        onClick={() => setIsOpenFilter(!isOpenFilter)}
                        className={`transition-transform duration-200 ${
                          isOpenFilter ? "rotate-270" : "rotate-90"
                        } cursor-pointer`}
                        src="/assets/icons/arrow_right.png"
                        width={8}
                        height={8}
                        alt="arrow"
                      />
                    </div>

                    <Filters
                      isOpen={isOpenFilter}
                      toggleOpen={() => setIsOpenFilter(!isOpenFilter)}
                      filterItems={filterItems}
                      filtersExtra={filtersExtra}
                      onClear={() => {
                        setFiltersExtra({ Checked: "", station: "" });
                        sessionStorage.removeItem("filtersExtra");
                      }}
                      onChange={handleFilterChange}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* bottom menu */}
            <div>
              <div
                className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 p-1 rounded-md shadow-md ${
                  status.setting?.theme === "light"
                    ? "bg-gray-50"
                    : "bg-gray-700"
                }`}
              >
                <Dropdown
                  label={
                    status.setting?.lang === "en"
                      ? "Select Bus Code"
                      : "የአውቶቢስ ቁጥር ይምረጡ"
                  }
                  options={busCodes}
                  selected={filters.bus_code}
                  onSelect={(val) => handleSelect("bus_code", val)}
                />
                <Dropdown
                  label={
                    status.setting?.lang === "en" ? "Source City" : "መነሻ ከተማ"
                  }
                  options={sourceCities}
                  selected={filters.source_city}
                  onSelect={(val) => handleSelect("source_city", val)}
                />
                <Dropdown
                  label={
                    status.setting?.lang === "en"
                      ? "Destination City"
                      : "መዳረሻ ከተማ"
                  }
                  options={destinationCities}
                  selected={filters.destination_city}
                  onSelect={(val) => handleSelect("destination_city", val)}
                />
                <Dropdown
                  label={
                    status.setting?.lang === "en" ? "Select Date" : "ቀን ይምረጡ"
                  }
                  options={dates}
                  selected={filters.date}
                  onSelect={(val) => handleSelect("date", val)}
                />
                <Dropdown
                  label={
                    status.setting?.lang === "en" ? "Select Time" : "ሰአት ይምረጡ"
                  }
                  options={times}
                  selected={filters.time}
                  onSelect={(val) => handleSelect("time", val)}
                />
              </div>

              {/* Ticket scanner + manual check */}
              <div className="mt-3 flex justify-between items-center">
                <div className="flex space-x-2">
                  <button
                    onClick={handleQrClick}
                    onMouseEnter={() => {}}
                    onMouseLeave={() => {}}
                    className="cursor-pointer"
                  >
                    <Image
                      src={
                        !supportive.isQr
                          ? status.setting?.theme === "light"
                            ? "/assets/icons/qr_guzo.svg"
                            : "/assets/icons/qr_guzo_white.svg"
                          : "/assets/icons/qr_guzo_hover.svg"
                      }
                      alt="qr"
                      width={24}
                      height={24}
                    />
                  </button>

                  <div className="flex items-center space-x-2">
                    <input
                      type="text"
                      placeholder={
                        status.setting?.lang === "en"
                          ? "Enter Ticket Number"
                          : "የቲኬት ቁጥር ያስገቡ"
                      }
                      value={manualTicket}
                      onChange={(e) => setManualTicket(e.target.value)}
                      className="border rounded px-3 py-0.5 w-auto"
                    />
                    <button
                      onClick={handleManualCheck}
                      disabled={manualLoading}
                      className="cursor-pointer bg-[#6654f9] text-white px-3 py-1 rounded hover:bg-[#6754f9e7] disabled:bg-gray-400"
                    >
                      {manualLoading
                        ? status.setting?.lang === "en"
                          ? "Checking..."
                          : "እየተረጋገጠ..."
                        : status.setting?.lang === "en"
                        ? "Verify"
                        : "ያረጋግጡ"}
                    </button>
                  </div>
                </div>

                <div>
                  <StatsHeader
                    checkedSeats={checkedSeats}
                    totalSeats={totalSeats}
                    firstStations={firstStations}
                    theme={status.setting?.theme}
                  />
                </div>
              </div>

              {/* scanner modal */}
              {showScanner &&
                (isAllSelected === false ? (
                  <QRScannerModal
                    onScan={handleScan}
                    onClose={() => setShowScanner(false)}
                    theme={status.setting?.theme}
                    lang={status.setting?.lang}
                  />
                ) : (
                  <div>
                    <p className="text-red-400 text-md italic">
                      All filter must be selected
                    </p>
                  </div>
                ))}

              {ticketMessage && (
                <div
                  className={`fixed top-20 left-1/2 -translate-x-1/2 w-[70%] ${
                    status.setting?.theme === "light"
                      ? "bg-gray-50"
                      : "bg-gray-700"
                  } p-4 rounded shadow-md z-60`}
                >
                  <p>
                    {typeof ticketMessage === "string"
                      ? ticketMessage
                      : ticketMessage?.message}
                  </p>
                  <button
                    onClick={() => setTicketMessage(null)}
                    className="mt-2 px-3 py-1 bg-red-500 text-white rounded"
                  >
                    OK
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* header columns */}
        <div className="mt-2 -mx-4">
          <div className="flex justify-center">
            <div className="px-4 overflow-x-auto w-full">
              <div className={`flex justify-center space-x-1 sm:space-x-2`}>
                <p
                  className={`border border-gray-300 rounded-sm flex justify-center items-center w-[45px] md:w-[90px] text-sm md:text-[16px] ${
                    status.setting?.theme === "light"
                      ? "bg-gray-100"
                      : "bg-gray-500"
                  }`}
                >
                  {status.setting?.lang === "en" ? "SN" : "ተ.ቁ"}
                </p>
                <p
                  className={`border border-gray-300 rounded-sm flex justify-center items-center w-[72px] md:w-[144px] text-sm md:text-[16px] ${
                    status.setting?.theme === "light"
                      ? "bg-gray-100"
                      : "bg-gray-500"
                  }`}
                >
                  {status.setting?.lang === "en" ? "#Seat" : "#ወንበር"}
                  <span>
                    <Image
                      src={
                        status.setting?.theme === "light"
                          ? "/assets/icons/seat.svg"
                          : "/assets/icons/seat_white.svg"
                      }
                      alt="seat"
                      width={16}
                      height={16}
                      className="w-[14px] sm:w-[16px]"
                    />
                  </span>
                </p>
                <p
                  className={`border border-gray-300 rounded-sm flex justify-center items-center w-[140px] sm:w-[200px] md:w-[250px] text-[11px] sm:text-[16px] md:text-[16px] ${
                    status.setting?.theme === "light"
                      ? "bg-gray-100"
                      : "bg-gray-500"
                  }`}
                >
                  {status.setting?.lang === "en" ? "Name" : "ስም"}
                </p>
                <p
                  className={`border border-gray-300 rounded-sm flex justify-center items-center w-[90px] sm:w-[120px] md:w-[180px] text-sm md:text-[16px] ${
                    status.setting?.theme === "light"
                      ? "bg-gray-100"
                      : "bg-gray-500"
                  }`}
                >
                  {status.setting?.lang === "en" ? "CheckIn" : "ማረጋገጥ"}
                </p>
                <div
                  className={`border border-gray-300 flex justify-between rounded-md items-center w-[110px] sm:w-[130px] md:w-[230px] pl-1 text-sm md:text-[16px] ${
                    status.setting?.theme === "light"
                      ? "bg-gray-100"
                      : "bg-gray-500"
                  }`}
                >
                  <p className="h-full w-[80px] sm:w-[110px] md:w-[200px] flex justify-center items-center">
                    {status.setting?.lang === "en"
                      ? "Wait Station"
                      : "መሳፈሪያ ቦታ"}
                  </p>
                  <Image
                    className="cursor-pointer w-[20px] sm:w-[24px]"
                    src="/assets/icons/cell_phone.svg"
                    alt="cell"
                    width={24}
                    height={24}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Seat list */}
      <div className="flex justify-center">
        <div className="py-2 space-y-2 overflow-x-auto">
          <div
            className={`scrollable-hiden w-full md:h-[320px] overflow-y-auto ${
              status.setting?.theme === "light" ? "bg-white" : "bg-gray-900"
            }`}
          >
            <SeatList
              reservedSeats={reservedSeats}
              hoveredIndex={hoveredIndex}
              setHoveredIndex={setHoveredIndex}
              theme={status.setting?.theme}
              lang={status.setting?.lang}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
