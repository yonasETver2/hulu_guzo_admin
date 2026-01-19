"use client";
import React, { useState, useEffect, useRef } from "react";
import SupportiveInput from "./SupportiveInput";
import SupportiveRadio from "./SupportiveRadio";
import SupportiveInputBottom from "./SupportiveInputBottom";
import { createPortal } from "react-dom";
import EthiopianCalendarMenu from "../../ticketComponents/CustomCalenderPicker/EthiopianDatePicker";
import GregorianCalendarMenu from "../../ticketComponents/CustomCalenderPicker/GregorianCalendarPicker";

import {
  gregorianToEthiopianDate,
  formatEthiopianLocalDate,
  ethiopianToGregorian,
  formatLocalDate,
} from "@/tools/constants";

interface SupportiveFormProps {
  fName: string;
  setFName: (val: string) => void;
  mName: string;
  setMName: (val: string) => void;
  lName: string;
  setLName: (val: string) => void;
  fNameAmh: string;
  setFNameAmh: (val: string) => void;
  mNameAmh: string;
  setMNameAmh: (val: string) => void;
  lNameAmh: string;
  setLNameAmh: (val: string) => void;
  sex: string;
  setSex: (val: string) => void;
  dLicense: string;
  setDLicense: (val: string) => void;
  nID: string;
  setNID: (val: string) => void;
  currentDate: string;
  setCurrentDate: (val: string) => void;
  errors: any;
  handleSubmit: (e: React.FormEvent) => void;
  status: any;
}

export default function SupportiveForm({
  fName,
  setFName,
  mName,
  setMName,
  lName,
  setLName,
  fNameAmh,
  setFNameAmh,
  mNameAmh,
  setMNameAmh,
  lNameAmh,
  setLNameAmh,
  sex,
  setSex,
  dLicense,
  setDLicense,
  nID,
  setNID,
  currentDate,
  setCurrentDate,
  errors,
  handleSubmit,
  status,
}: SupportiveFormProps) {
  const [openDate, setOpenDate] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [calendarPos, setCalendarPos] = useState({ top: 0, left: 0, width: 0 });

  const calendarRef = useRef<HTMLDivElement>(null);

  const openCalendar = () => {
    if (!inputRef.current) return;

    const rect = inputRef.current.getBoundingClientRect();
    const viewportHeight = window.innerHeight;

    const CALENDAR_HEIGHT = 350; // same as maxHeight
    const SAFE_TOP = 120; // 👈 height of your header/navbar

    const spaceBelow = viewportHeight - rect.bottom;
    const spaceAbove = rect.top;

    let top: number;

    if (spaceBelow < CALENDAR_HEIGHT && spaceAbove > CALENDAR_HEIGHT) {
      // 🔼 ABOVE (bottom touches input top)
      top = rect.top - CALENDAR_HEIGHT;
    } else {
      // 🔽 BELOW
      top = rect.bottom;
    }

    // 🛑 Clamp so calendar never hides under header
    if (top < SAFE_TOP) {
      top = SAFE_TOP;
    }

    // 🛑 Also prevent bottom overflow
    if (top + CALENDAR_HEIGHT > viewportHeight) {
      top = viewportHeight - CALENDAR_HEIGHT - 10;
    }

    setCalendarPos({
      top,
      left: rect.left,
      width: rect.width,
    });

    setOpenDate(true);
  };

  const handleCalenderOpen = () => {
    setOpenDate(!openDate);
    openCalendar();
  };

  useEffect(() => {
    const today = new Date();
    const todayStr = formatLocalDate(today);

    setCurrentDate(todayStr); // ✅ always Gregorian
  }, []);

  useEffect(() => {
    if (!openDate) return;

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;

      if (
        inputRef.current?.contains(target) ||
        calendarRef.current?.contains(target)
      ) {
        return; // clicked inside → do nothing
      }

      setOpenDate(false); // clicked outside → close
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openDate]);

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 md:w-[900px]   border border-gray-300 shadow-md rounded-md p-4 sm-dr-1 "
    >
      <div className="flex justify-between">
        <SupportiveInput
          labelEn="First Name English"
          labelAmh="የመጀመሪያ ስም እንግሊዘኛ"
          value={fName}
          onChange={setFName}
          error={errors.fName}
          id="fName"
          status={status}
        />
        <SupportiveInput
          labelEn="First Name Amharic"
          labelAmh="የመጀመሪያ ስም አማርኛ"
          value={fNameAmh}
          onChange={setFNameAmh}
          error={errors.fNameAmh}
          id="fNameAmh"
          status={status}
        />
      </div>

      <div className="flex justify-between">
        <SupportiveInput
          labelEn="Middle Name English"
          labelAmh="የአባት ስም እንግሊዘኛ"
          value={mName}
          onChange={setMName}
          error={errors.mName}
          id="mName"
          status={status}
        />
        <SupportiveInput
          labelEn="Middle Name Amharic"
          labelAmh="የአባት ስም አማርኛ"
          value={mNameAmh}
          onChange={setMNameAmh}
          error={errors.mNameAmh}
          id="mNameAmh"
          status={status}
        />
      </div>

      <div className="flex justify-between">
        <SupportiveInput
          labelEn="Last Name English"
          labelAmh="የአያት ስም እንግሊዘኛ"
          value={lName}
          onChange={setLName}
          error={errors.lName}
          id="lName"
          status={status}
        />
        <SupportiveInput
          labelEn="Last Name Amharic"
          labelAmh="የአያት ስም አማርኛ"
          value={lNameAmh}
          onChange={setLNameAmh}
          error={errors.lNameAmh}
          id="lNameAmh"
          status={status}
        />
      </div>

      <SupportiveRadio
        labelEn="Sex"
        labelAmh="ፆታ"
        value={sex}
        setValue={setSex}
        error={errors.sex}
        status={status}
      />

      <div className="md:flex md:justify-between space-y-2">
        <SupportiveInputBottom
          labelEn="Driver License"
          labelAmh="መንጃ ፍቃድ"
          value={dLicense}
          onChange={setDLicense}
          error={errors.dLicense}
          id="dLicense"
          status={status}
        />

        <SupportiveInputBottom
          labelEn="National ID"
          labelAmh="ብሄራዊ ቁጥር"
          value={nID}
          onChange={setNID}
          error={errors.nID}
          id="nID"
          status={status}
        />
      </div>

      <div className="md:-mt-2">
        {/* Date of Hired */}
        <div className="relative">
          <label htmlFor="dHired">
            {status.setting?.lang === "en" ? "Date of Hired" : "የተቀጠሩበት ቀን"}
          </label>

          {/* Display Input */}
          <input
            type="text"
            ref={inputRef}
            readOnly
            value={
              status.setting?.lang === "en"
                ? currentDate
                : formatEthiopianLocalDate(
                    currentDate ? new Date(currentDate) : new Date()
                  )
            }
            onClick={handleCalenderOpen}
            className={`border border-gray-300 p-1 rounded-md w-full cursor-pointer ${
              status.setting?.theme === "light" ? "bg-white" : "bg-gray-600"
            }`}
          />

          {/* Floating calendar */}
          {openDate &&
            createPortal(
              <div
                ref={calendarRef}
                style={{
                  position: "fixed", // ✅ MUST be fixed
                  top: calendarPos.top,
                  left: calendarPos.left,
                  width: "auto",
                  zIndex: 40, // ensure above everything
                  borderRadius: "8px",
                  maxHeight: "350px",
                  overflowY: "auto",
                }}
              >
                {status.setting?.lang === "en" ? (
                  <GregorianCalendarMenu
                    selected={new Date(currentDate)}
                    onSelect={(date: Date) => {
                      setCurrentDate(formatLocalDate(date));
                      setOpenDate(false);
                    }}
                  />
                ) : (
                  <EthiopianCalendarMenu
                    selected={gregorianToEthiopianDate(new Date(currentDate))}
                    onSelect={(ethDate: any) => {
                      const greg = ethiopianToGregorian(ethDate);
                      setCurrentDate(formatLocalDate(greg));
                      setOpenDate(false);
                    }}
                  />
                )}
              </div>,
              document.body
            )}
        </div>
      </div>

      <button
        type="submit"
        className="w-full p-1 bg-[#5376f6] hover:bg-[#5376f6a0] rounded-md text-white cursor-pointer "
      >
        {status.setting?.lang === "en" ? "Submit" : "ያስገቡ"}
      </button>
    </form>
  );
}
