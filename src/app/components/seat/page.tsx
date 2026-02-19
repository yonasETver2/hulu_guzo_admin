"use client";
import React, { useState } from "react";
import useUserMenu from "@/app/components/commonHooks/menu/useUserMenu";
import MenuToggleButton from "@/app/components/commonHooks/menu/MenuToggleButton";
import SideMenu from "@/app/components/commonHooks/menu/SideMenu";
import { useGlobalState } from "@/app/globalContext/GlobalState";
import { busLayout, CONST } from "@/tools/constants";
import SeatMap from "./SeatMap";
import BusTypeDropdown from "./BusTypeDropdown";
import { buildEmptySeatMap } from "./utils/seatUtils";

type SeatIdsType = {
  rowSeats: Record<number, number>;
  blankIndices?: Record<number, number[]>;
} & {
  [seatKey: string]:
    | string
    | Record<number, number>
    | Record<number, number[]>
    | undefined;
};

export default function BusSeat() {
  const { status } = useGlobalState();

  const { menuVisible, setMenuVisible } = useUserMenu();

  const [seatIds, setSeatIds] = useState<SeatIdsType>({
    rowSeats: {},
    blankIndices: {},
  });

  const [selectedBus, setSelectedBus] =
    useState<keyof typeof busLayout>("Large Bus");

  const [openBusDropdown, setOpenBusDropdown] = useState(false);

  const selectBus = (code: "Large Bus" | "Min Bus") => {
    setSelectedBus(code);
    setSeatIds(buildEmptySeatMap(code));
    setOpenBusDropdown(false);
  };

  // -----------------------
  // Update Seats from API
  // -----------------------
const handleUpdate = async () => {
  if (!selectedBus) return alert("Please select a bus type first");

  try {
    const res = await fetch(
      `/api/getSeats?category_type=${encodeURIComponent(
        selectedBus
      )}&provider_id=${CONST.transporterID.id}`
    );
    const data = await res.json();

    if (!res.ok || !data.success) throw new Error(data.error || "Failed");

    // Map seats to keys matching SeatMap format: "row-col"
    const seatNumbers: Record<string, string> = {};
    data.seats.forEach((seat: any) => {
      const key = `${seat.seat_row}-${seat.seat_col}`;
      seatNumbers[key] = seat.seat_number || "";
    });

    // Update state with both layout and seat numbers
    setSeatIds({
      ...seatNumbers, // seat numbers first
      rowSeats: data.rowSeats, 
      blankIndices: data.blankIndices,
    });
  } catch (err: any) {
    console.error("Fetch seats error:", err);
    alert(err.message || "Failed to fetch assigned seats");
  }
};


  // -----------------------
  // Submit Seat Assignments
  // -----------------------
  const handleSubmit = async () => {
    if (!selectedBus) return alert("Please select a bus type first");

    const layout = busLayout[selectedBus];
    const seat_data: { seat_number: string; row: number; col: number }[] = [];
    const in_layout: { blankCols: Record<string, number[]> } = {
      blankCols: {},
    };

    Object.entries(layout.rowSeats).forEach(([rowStr, seatCount]) => {
      const row = parseInt(rowStr);
      const blanks = layout.blankIndices?.[row as 4 | 5] || [];

      in_layout.blankCols[row.toString()] = blanks;

      for (let col = 1; col <= seatCount; col++) {
        if (blanks.includes(col)) continue;

        const key = `${row}-${col}`;
        const seatRaw = seatIds[key];
        const seatNumber = typeof seatRaw === "string" ? seatRaw.trim() : "";

        if (!seatNumber) {
          alert(`Seat at row ${row}, column ${col} must be assigned.`);
          throw new Error("Missing seat number");
        }

        seat_data.push({ seat_number: seatNumber, row, col });
      }
    });

    try {
      const res = await fetch("/api/assignSeats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provider_id: CONST.transporterID.id,
          category_type: selectedBus,
          seat_data,
          in_layout,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to assign seats");
      alert("Seats assigned/updated successfully!");
    } catch (err: any) {
      console.error(err);
      alert(err.message || "Failed to assign seats");
    }
  };

  // -----------------------
  // JSX
  // -----------------------
  return (
    <div className="px-4">
      {/**Menu Button */}
      <MenuToggleButton
        menuVisible={menuVisible}
        setMenuVisible={setMenuVisible}
      />
      {/**Side Menu */}
      <SideMenu menuVisible={menuVisible} count={9} />

      <div className="text-center mt-10 mb-4">
        <h1 className="text-xl font-semibold">
          {status.setting?.lang === "en"
            ? "Assign Seat Number"
            : "የወንበር ቁጥር ይመድቡ"}
        </h1>
      </div>

      <div className="flex justify-between items-center">
        <BusTypeDropdown
          selected={selectedBus}
          isOpen={openBusDropdown}
          onToggle={() => setOpenBusDropdown((v) => !v)}
          onSelect={selectBus}
          theme={status.setting?.theme}
          lang={status.setting?.lang}
        />

        {/* Sticky top-right buttons */}
        <div className="flex space-x-2">
          <button
            onClick={handleUpdate}
            className="bg-green-600 hover:bg-green-500 px-4 py-1 rounded-md text-white cursor-pointer shadow-md"
          >
            {status.setting?.lang === "en" ? "Update" : "አሻሽል"}
          </button>

          <button
            onClick={handleSubmit}
            className="bg-[#5376f6] hover:bg-[#5376f6c8] px-4 py-1 rounded-md text-white cursor-pointer shadow-md"
          >
            {status.setting?.lang === "en" ? "Submit" : "መዝግብ"}
          </button>
        </div>
      </div>

      <div className="mt-10 flex justify-center">
        <SeatMap
          seatIds={{
            ...seatIds,
            rowSeats: busLayout[selectedBus]?.rowSeats,
            blankIndices: busLayout[selectedBus]?.blankIndices,
          }}
          setSeatIds={setSeatIds}
        />
      </div>
    </div>
  );
}
