// /components/updateDriver/DriverForm.tsx
import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import EthiopianCalendarMenu from "../../ticketComponents/CustomCalenderPicker/EthiopianDatePicker";
import GregorianCalendarMenu from "../../ticketComponents/CustomCalenderPicker/GregorianCalendarPicker";
import Image from "next/image";
import {
  formatEthiopianDateNoWeekDay,
  formatGregorianDateNoWeekDay,
  gregorianToEthiopianDate,
  formatEthiopianLocalDate,
  ethiopianToGregorian,
  formatLocalDate,
} from "@/tools/constants";


// Props for the component

interface DriverFormProps {
  row: {
    first_name: string;
    first_name_amh: string;
    middel_name: string;
    middel_name_amh: string;
    last_name: string;
    last_name_amh: string;
    sex: string;
    national_id: string;
    driver_licence: string | number
    date_of_hired: string | Date;
  };
  isCross: boolean;
  setIsCross: (value: boolean) => void;
  close: () => void;
  submit: (e: React.FormEvent<HTMLFormElement>) => void;
  status: {
    setting?: {
      theme?: string;
      lang?: string;
    };
  };
  form: any; // keep as is to not change your logic
}

export default function DriverForm({
  row,
  isCross,
  setIsCross,
  close,
  submit,
  status,
  form,
}: DriverFormProps) {
  const {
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
  } = form;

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
    <div
      className={`${
        status.setting?.theme === "light" ? "text-black" : "text-white"
      } flex justify-center`}
    >
      <form
        onSubmit={submit}
        className="space-y-3 w-full border border-gray-300 shadow-md rounded-md p-4 sm-dr-1"
      >
        <div className="flex justify-end">
          <Image
            onClick={close}
            onMouseEnter={() => setIsCross(true)}
            onMouseLeave={() => setIsCross(false)}
            src={
              isCross
                ? "/assets/icons/cross_close_hover.svg"
                : "/assets/icons/cross_close.svg"
            }
            width={12}
            height={12}
            alt="close"
            className="cursor-pointer"
          />
        </div>

        <p className="text-xl font-semibold text-gray-400 pb-2 -mt-2 text-center">
          {status.setting?.lang === "en" ? "Update Driver" : "ሹፌር ያሻሽሉ"}
        </p>

        {/* First Name */}
        <div className="flex justify-between">
          <div className="w-[49%]">
            <label htmlFor="fName" className="text-[13px] sm:text-[16px]">
              {status.setting?.lang === "en"
                ? "First Name English"
                : "የመጀመሪያ ስም እንግሊዘኛ"}
            </label>
            <input
              value={fName}
              placeholder={row.first_name}
              onChange={(e) => setFName(e.target.value)}
              className="border border-gray-300 p-1 rounded-md w-full"
              id="fName"
            />
            {errors.fName && (
              <p className="text-red-500 text-sm">{errors.fName}</p>
            )}
          </div>
          <div className="w-[49%]">
            <label htmlFor="fNameAmh" className="text-[13px] sm:text-[16px]">
              {status.setting?.lang === "en"
                ? "First Name Amharic"
                : "የመጀመሪያ ስም አማርኛ"}
            </label>
            <input
              value={fNameAmh}
              placeholder={row.first_name_amh}
              onChange={(e) => setFNameAmh(e.target.value)}
              className="border border-gray-300 p-1 rounded-md w-full"
              id="fNameAmh"
            />
            {errors.fNameAmh && (
              <p className="text-red-500 text-sm">{errors.fNameAmh}</p>
            )}
          </div>
        </div>

        {/* Middle Name */}
        <div className="flex justify-between">
          <div className="w-[49%]">
            <label htmlFor="mName" className="text-[13px] sm:text-[16px]">
              {status.setting?.lang === "en"
                ? "Middle Name English"
                : "የአባት ስም እንግሊዘኛ"}
            </label>
            <input
              value={mName}
              placeholder={row.middel_name}
              onChange={(e) => setMName(e.target.value)}
              className="border border-gray-300 p-1 rounded-md w-full"
              id="mName"
            />
            {errors.mName && (
              <p className="text-red-500 text-sm">{errors.mName}</p>
            )}
          </div>
          <div className="w-[49%]">
            <label htmlFor="mNameAmh" className="text-[13px] sm:text-[16px]">
              {status.setting?.lang === "en"
                ? "Middle Name Amharic"
                : "የአባት ስም አማርኛ"}
            </label>
            <input
              value={mNameAmh}
              placeholder={row.middel_name_amh}
              onChange={(e) => setMNameAmh(e.target.value)}
              className="border border-gray-300 p-1 rounded-md w-full"
              id="mNameAmh"
            />
            {errors.mNameAmh && (
              <p className="text-red-500 text-sm">{errors.mNameAmh}</p>
            )}
          </div>
        </div>

        {/* Last Name */}
        <div className="flex justify-between">
          <div className="w-[49%]">
            <label htmlFor="lName" className="text-[13px] sm:text-[16px]">
              {status.setting?.lang === "en"
                ? "Last Name English"
                : "የአያት ስም እንግሊዘኛ"}
            </label>
            <input
              value={lName}
              placeholder={row.last_name}
              onChange={(e) => setLName(e.target.value)}
              className="border border-gray-300 p-1 rounded-md w-full"
              id="lName"
            />
            {errors.lName && (
              <p className="text-red-500 text-sm">{errors.lName}</p>
            )}
          </div>
          <div className="w-[49%]">
            <label htmlFor="lNameAmh" className="text-[13px] sm:text-[16px]">
              {status.setting?.lang === "en"
                ? "Last Name Amharic"
                : "የአያት ስም አማርኛ"}
            </label>
            <input
              value={lNameAmh}
              placeholder={row.last_name_amh}
              onChange={(e) => setLNameAmh(e.target.value)}
              className="border border-gray-300 p-1 rounded-md w-full"
              id="lNameAmh"
            />
            {errors.lNameAmh && (
              <p className="text-red-500 text-sm">{errors.lNameAmh}</p>
            )}
          </div>
        </div>

        {/* Sex */}
        <div>
          <div className="flex space-x-4">
            <label>{status.setting?.lang === "en" ? "Sex" : "ፆታ"}</label>
            <div className="flex space-x-4">
              <label>
                <input
                  type="radio"
                  name="sex"
                  checked={sex === "male"}
                  onChange={() => setSex("male")}
                />{" "}
                {status.setting?.lang === "en" ? "Male" : "ወንድ"}
              </label>
              <label>
                <input
                  type="radio"
                  name="sex"
                  checked={sex === "female"}
                  onChange={() => setSex("female")}
                />{" "}
                {status.setting?.lang === "en" ? "Female" : "ሴት"}
              </label>
              &nbsp;
              <span className="italic text-sm">
                {status.setting?.lang === "en" ? "old" : "ነባር"}{" "}
                {status.setting?.lang === "en"
                  ? `(${
                      row.sex.charAt(0).toUpperCase() +
                      row.sex.slice(1).toLowerCase()
                    })`
                  : `(${
                      row.sex.charAt(0).toUpperCase() +
                        row.sex.slice(1).toLowerCase() ===
                      "Male"
                        ? "ወንድ"
                        : "ሴት"
                    })`}
              </span>
            </div>
          </div>
          {errors.sex && <p className=" text-red-500 text-sm">{errors.sex}</p>}
        </div>

        <div className="md:flex md:justify-between md:space-x-4 space-y-2 md:space-y-0 ">
          {/* Driver License */}
          <div className="md:w-[50%]">
            <label htmlFor="dLicense">
              {status.setting?.lang === "en" ? "Driver License" : "መንጃ ፍቃድ"}
            </label>
            <input
              value={dLicense}
              placeholder={String(row.driver_licence)}
              onChange={(e) => setDLicense(e.target.value)}
              className="border border-gray-300 p-1 rounded-md w-full"
              id="dLicense"
            />
            {errors.dLicense && (
              <p className="text-red-500 text-sm">{errors.dLicense}</p>
            )}
          </div>

          {/* National ID */}
          <div className="md:w-[50%]">
            <label htmlFor="nID">
              {status.setting?.lang === "en" ? "National ID" : "ብሄራዊ ቁጥር"}
            </label>
            <input
              value={nID}
              placeholder={row.national_id}
              onChange={(e) => setNID(e.target.value)}
              className="border border-gray-300 p-1 rounded-md w-full"
              id="nID"
            />
            {errors.nID && <p className="text-red-500 text-sm">{errors.nID}</p>}
          </div>
        </div>

        {/* Date of Hired */}
        <div className="relative">
          <label htmlFor="dHired">
            {status.setting?.lang === "en" ? "Date of Hired" : "የተቀጠሩበት ቀን"}
            &nbsp;( {status.setting?.lang === "en" ? "old" : "ነባር"}{" "}
            <span className="italic text-sm">
              {status.setting?.lang === "en"
                ? formatGregorianDateNoWeekDay(new Date(row.date_of_hired))
                : formatEthiopianDateNoWeekDay(new Date(row.date_of_hired))}
              )
            </span>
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

        <button
          type="submit"
          className="w-full p-1 bg-[#5376f6] hover:bg-[#5376f6a0] rounded-md text-white cursor-pointer lg:mb-4"
        >
          {status.setting?.lang === "en" ? "Submit" : "ያስገቡ"}
        </button>
      </form>
    </div>
  );
}
