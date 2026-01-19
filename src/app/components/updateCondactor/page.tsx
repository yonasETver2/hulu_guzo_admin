// UpdateCondactor.tsx
"use client";
import React, { useState } from "react";
import { useGlobalState } from "@/app/globalContext/GlobalState";
import useCondactorForm from "./hooks/useCondactorForm";
import useCondactorFetch from "./hooks/useCondactorFetch";
import CondactorTable from "./CondactorTable";
import SortDropdown from "./SortDropdown";
import MenuToggleButton from "@/app/components/commonHooks/menu/MenuToggleButton";
import SideMenu from "@/app/components/commonHooks/menu/SideMenu";

import { CONST } from "@/tools/constants";

export default function UpdateCondactor() {
  const { status } = useGlobalState();

  const providerId = CONST.transporterID.id;

  // form + submit hook
  const form = useCondactorForm(status);

  // fetch + sort logic
  const {
    condactorList,
    loading,
    error,
    sortDirections,
    handleSortClick,
    setCondactorList,
  } = useCondactorFetch(providerId);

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
    condactor: {
      supportive_id: string;
      first_name: string;
      middel_name: string;
      last_name: string;
      first_name_amh: string;
      middel_name_amh: string;
      last_name_amh: string;
      sex: string;
      date_of_hired: string | Date;
      national_id?: string; // optional if you add it dynamically
    },
    index: number
  ) => {
    form.setSelectedConductorId(Number(condactor.supportive_id));
    form.setFName(condactor.first_name || "");
    form.setMName(condactor.middel_name || "");
    form.setLName(condactor.last_name || "");
    form.setFNameAmh(condactor.first_name_amh || "");
    form.setMNameAmh(condactor.middel_name_amh || "");
    form.setLNameAmh(condactor.last_name_amh || "");
    form.setSex(condactor.sex || "");
    form.setNID(condactor.national_id || "");
    setIsVisibleInfo(index);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.validate()) return;
    if (!form.selectedConductorId) return alert("No condactor selected");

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
      const res = await fetch("/api/updateConductor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          supportive_id: form.selectedConductorId,
          fName: safe(form.fName),
          mName: safe(form.mName),
          lName: safe(form.lName),
          fNameAmh: safe(form.fNameAmh),
          mNameAmh: safe(form.mNameAmh),
          lNameAmh: safe(form.lNameAmh),
          sex: safe(form.sex),
          nID: safe(form.nID),
          date_of_hired: convertToSQLDate(form.currentDate),
        }),
      });

      const data = await res.json();
      if (!res.ok)
        throw new Error(data.message || "Failed to update condactor");

      alert(
        status.setting?.lang === "en"
          ? "Conductor updated successfully!"
          : "ረዳት በትክክል ተሻሽሏል!"
      );

      // ✅ Update condactor List locally without refetching
      setCondactorList((prev) =>
        prev.map((condactor) =>
          condactor.supportive_id === String(form.selectedConductorId)
            ? {
                ...condactor,
                first_name: form.fName || condactor.first_name,
                middel_name: form.mName || condactor.middel_name,
                last_name: form.lName || condactor.last_name,
                first_name_amh: form.fNameAmh || condactor.first_name_amh,
                middel_name_amh: form.mNameAmh || condactor.middel_name_amh,
                last_name_amh: form.lNameAmh || condactor.last_name_amh,
                sex: form.sex || condactor.sex,
                national_id: form.nID || condactor.national_id,
                date_of_hired: form.currentDate || condactor.date_of_hired,
              }
            : condactor
        )
      );

      // Reset form
      form.setSelectedConductorId(null);
      form.setFName("");
      form.setMName("");
      form.setLName("");
      form.setFNameAmh("");
      form.setMNameAmh("");
      form.setLNameAmh("");
      form.setSex("");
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
          {status.setting?.lang === "en" ? "Update Bus Condactor" : "ረዳት ያሻሽሉ"}
        </p>
      </div>
      <div className="md:mt-12 lg:mt-10">
        <SortDropdown
          isOpenSort={isOpenSort}
          toggleDropdownSort={toggleDropdownSort}
          sort={sort}
          sortDirections={sortDirections}
          sortIndex={sortIndex ?? 0} // <-- fallback to 0
          handleSortClick={(s: { key: string }, i: number) => {
            setSortIndex(i);
            handleSortClick(s, i);
          }}
          status={status}
        />

        {/* Table + form rows */}

        <CondactorTable
          status={status}
          condactorList={condactorList}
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
