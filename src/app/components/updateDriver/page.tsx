// UpdateDriver.tsx
"use client";
import React, { useState } from "react";
import { useGlobalState } from "@/app/globalContext/GlobalState";
import useDriverForm from "./hooks/useDriverForm";
import useDriverFetch from "./hooks/useDriverFetch";
import DriverTable from "./DriverTable";
import SortDropdown from "./SortDropdown";
import MenuToggleButton from "@/app/components/commonHooks/menu/MenuToggleButton";
import SideMenu from "@/app/components/commonHooks/menu/SideMenu";

import { CONST } from "@/tools/constants";

export default function UpdateDriver() {
  const { status } = useGlobalState();

  const providerId = CONST.transporterID.id;

  // form + submit hook
  const form = useDriverForm(status);

  // fetch + sort logic
  const {
    driverList,
    loading,
    error,
    sortDirections,
    handleSortClick,
    setDriverList,
  } = useDriverFetch(providerId);

  // UI state
  const [menuVisible, setMenuVisible] = useState(false);
  const [isOpenSort, setIsOpenSort] = useState(false);
  const [isPencil, setIsPencil] = useState<number | null>(null);
  const [isVisibleInfo, setIsVisibleInfo] = useState<number | null>(null);
  const [isCross, setIsCross] = useState(false);
  const [sortIndex, setSortIndex] = useState<number | null>(0);

  const toggleDropdownSort = () => setIsOpenSort(!isOpenSort);

  const sort =
    status.setting?.lang === "en"
      ? [
          { key: "id", list: "ID" },
          { key: "name", list: "Full Name" },
          { key: "date", list: "Date" },
        ]
      : [
          { key: "id", list: "አይዲ" },
          { key: "name", list: "ሙሉ ስም" },
          { key: "date", list: "ቀን" },
        ];

  const handleStaffChange = (
    driver: {
      driver_id: string;
      first_name: string;
      middel_name: string;
      last_name: string;
      first_name_amh: string;
      middel_name_amh: string;
      last_name_amh: string;
      sex: "male" | "female";
      driver_licence: string | number;
      date_of_hired: string | Date; // ISO string
      national_id: string;
    },
    index: number
  ) => {
    form.setSelectedDriverId(Number(driver.driver_id));
    form.setFName(driver.first_name || "");
    form.setMName(driver.middel_name || "");
    form.setLName(driver.last_name || "");
    form.setFNameAmh(driver.first_name_amh || "");
    form.setMNameAmh(driver.middel_name_amh || "");
    form.setLNameAmh(driver.last_name_amh || "");
    form.setSex(driver.sex || "");
    form.setDLicense(String(driver.driver_licence || ""));
    form.setNID(driver.national_id || "");
    const hiredDate =
      driver.date_of_hired instanceof Date
        ? driver.date_of_hired.toISOString().split("T")[0]
        : driver.date_of_hired?.split("T")[0] ?? "";
    form.setCurrentDate(hiredDate);

    setIsVisibleInfo(index);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.validate()) return;
    if (!form.selectedDriverId) return alert("No driver selected");

    const safe = (val: string | undefined | null) => {
      if (!val || val.trim() === "") return null;
      return val;
    };

    const convertToSQLDate = (dateStr: string | null) => {
      if (!dateStr) return null;
      if (dateStr.includes("-")) return dateStr;
      if (dateStr.includes("/")) {
        const [month, day, year] = dateStr.split("/");
        return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
      }
      return null;
    };

    try {
      const res = await fetch("/api/updateDriver", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          driver_id: form.selectedDriverId,
          fName: safe(form.fName),
          mName: safe(form.mName),
          lName: safe(form.lName),
          fNameAmh: safe(form.fNameAmh),
          mNameAmh: safe(form.mNameAmh),
          lNameAmh: safe(form.lNameAmh),
          sex: safe(form.sex),
          dLicense: safe(form.dLicense),
          nID: safe(form.nID),
          date_of_hired: convertToSQLDate(form.currentDate),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to update driver");

      alert(
        status.setting?.lang === "en"
          ? "Driver updated successfully!"
          : "ሹፌር በትክክል ተሻሽሏል!"
      );

      // ✅ Update driverList locally without refetching
      setDriverList((prev) =>
        prev.map((driver) =>
          driver.driver_id === String(form.selectedDriverId)
            ? {
                ...driver,
                first_name: form.fName || driver.first_name,
                middel_name: form.mName || driver.middel_name,
                last_name: form.lName || driver.last_name,
                first_name_amh: form.fNameAmh || driver.first_name_amh,
                middel_name_amh: form.mNameAmh || driver.middel_name_amh,
                last_name_amh: form.lNameAmh || driver.last_name_amh,
                sex: form.sex || driver.sex,
                driver_licence: form.dLicense || driver.driver_licence,
                national_id: form.nID || driver.national_id,
                date_of_hired: form.currentDate || driver.date_of_hired,
              }
            : driver
        )
      );

      // Reset form
      form.setSelectedDriverId(null);
      form.setFName("");
      form.setMName("");
      form.setLName("");
      form.setFNameAmh("");
      form.setMNameAmh("");
      form.setLNameAmh("");
      form.setSex("");
      form.setDLicense("");
      form.setNID("");
      form.setCurrentDate("");
      setIsVisibleInfo(null);
    } catch (error: any) {
      alert(
        status.setting?.lang === "en"
          ? error.message
          : "ስህተት ተከስቷል። " + error.message
      );
    }
  };

  return (
    <div className="p-4">
      <MenuToggleButton
        menuVisible={menuVisible}
        setMenuVisible={setMenuVisible}
      />
      <SideMenu menuVisible={menuVisible} count={6} />

      {/**top title */}
      <div
        className={`fixed top-0 left-0 w-full flex justify-center z-40 pt-27 pb-6 md:pb-4 ${
          status.setting?.theme === "light" ? "bg-white" : "bg-black"
        }`}
      >
        <p className="text-lg sm:text-2xl font-semibold">
          {" "}
          {status.setting?.lang === "en" ? "Update Driver" : "ሹፌር ያሻሽሉ"}
        </p>
      </div>
      <div className="md:mt-12 lg:mt-10">
        <SortDropdown
          isOpenSort={isOpenSort}
          toggleDropdownSort={toggleDropdownSort}
          sort={sort}
          sortDirections={sortDirections}
          sortIndex={sortIndex}
          handleSortClick={(s: { key: string }, i: number) => {
            setSortIndex(i);
            handleSortClick(s, i);
          }}
          status={status}
        />

        {/* Table + form rows */}

        <DriverTable
          status={status}
          driverList={driverList}
          loading={loading}
          error={error}
          isVisibleInfo={isVisibleInfo}
          setIsVisibleInfo={setIsVisibleInfo}
          isPencil={isPencil}
          handelPencil={setIsPencil}
          handleStaffChange={handleStaffChange}
          isCross={isCross}
          setIsCross={setIsCross}
          form={form}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}
