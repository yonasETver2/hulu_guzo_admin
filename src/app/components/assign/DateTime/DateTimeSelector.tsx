"use client";
import React, { useEffect, useState } from "react";
import { useGlobalState } from "@/app/globalContext/GlobalState";
import PriceAndSubmitBar from "./PriceAndSubmitBar";
import YearSelector from "./YearSelector";
import MonthSelector from "./MonthSelector";
import Calendar from "./Calendar";
import { months, yearOptions } from "@/tools/constants";

interface Props {
  onSubmit: () => void;
  cityOne: string;
  cityTwo: string;
  cityOneAmh: string;
  cityTwoAmh: string;
  busCode: number | string | null;
  driver: number | string | null;
  suportive: number | string | null;
  setCityOne: (v: string) => void;
  setCityTwo: (v: string) => void;
  setBusCode: (v: any) => void;
  setDriver: (v: any) => void;
  setSuportive: (v: any) => void;
}

export default function DateTimeSelector({
  onSubmit,
  cityOne,
  cityTwo,
  cityOneAmh,
  cityTwoAmh,
  busCode,
  driver,
  suportive,
  setCityOne,
  setCityTwo,
  setBusCode,
  setDriver,
  setSuportive,
}: Props) {
  const { status } = useGlobalState();

  const [selectedYear, setSelectedYear] = useState<number>(
    new Date().getFullYear()
  );
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null);

  const [selectedDatesByMonth, setSelectedDatesByMonth] = useState<any>({});
  const [selectedDatesKeys, setSelectedDatesKeys] = useState<any[]>([]);
  const [price, setPrice] = useState<string>("");
  const [errors, setErrors] = useState<any>({});

  // handlers used by subcomponents
  const handleChangeYear = (
    selectedOption: { value: number } | number | null
  ) => {
    // accept either the original object-style or a number
    const value =
      selectedOption && typeof selectedOption === "object"
        ? (selectedOption as any).value
        : (selectedOption as number | null);
    setSelectedYear(value || new Date().getFullYear());
  };

  const handleMonthClick = (monthIndex: number) => {
    setSelectedMonth(monthIndex);
  };

  const handleRemoveDate = (dateStr: string, monthIndex: number) => {
    setSelectedDatesByMonth((prev: any) => {
      const updatedMonthDates = { ...(prev[monthIndex] || {}) };
      delete updatedMonthDates[dateStr];
      return { ...prev, [monthIndex]: updatedMonthDates };
    });
  };

  // flatten selectedDatesByMonth for display
  useEffect(() => {
    const allEntries: any[] = [];
    Object.keys(selectedDatesByMonth).forEach((monthKey) => {
      const monthData = selectedDatesByMonth[monthKey];
      if (monthData) {
        Object.values(monthData).forEach((entry: any) => {
          allEntries.push({
            year: Number(entry.date.split("-")[0]),
            month: entry.month,
            date: entry.date,
            time: entry.time,
          });
        });
      }
    });
    setSelectedDatesKeys(allEntries);
  }, [selectedDatesByMonth]);

  // same formatting function
  const formatDatesForAPI = (selectedDatesByMonthParam: any) => {
    const result: any = {};
    Object.values(selectedDatesByMonthParam).forEach((monthData: any) => {
      Object.values(monthData).forEach(({ date, time }: any) => {
        const year = date.split("-")[0];
        const month = String(new Date(date).getMonth() + 1);
        if (!result[year]) result[year] = {};
        if (!result[year][month]) result[year][month] = [];
        result[year][month].push({ date, time });
      });
    });
    return result;
  };

  const validate = () => {
    const newErrors: any = {};
    if ((cityOne || "").trim() === "") newErrors.cityOne = "Departure city, ";
    if ((cityTwo || "").trim() === "") newErrors.cityTwo = "Destination city, ";
    if ((cityOneAmh || "").trim() === "")
      newErrors.cityOneAmh = "Departure city, ";
    if ((cityTwoAmh || "").trim() === "")
      newErrors.cityTwoAmh = "Destination city, ";
    if (busCode === 0 || busCode === null || busCode === undefined)
      newErrors.busCode = "Bus code, ";
    if (driver === 0 || driver === null || driver === undefined)
      newErrors.driver = "Driver, ";
    if (suportive === 0 || suportive === null || suportive === undefined)
      newErrors.suportive = "Supportive staff, ";
    if (
      (price || "").trim() === "" ||
      Number((price || "").trim()) < 200 ||
      Number((price || "").trim()) > 3000
    )
      newErrors.price = "Price (200 - 3000), ";

    let emptyTimeFound = false;
    Object.values(selectedDatesByMonth).forEach((monthDates: any) => {
      Object.values(monthDates).forEach(({ time }: any) => {
        if (!time || time.trim() === "" || time === "00:00")
          emptyTimeFound = true;
      });
    });
    if (emptyTimeFound)
      newErrors.time = "All selected dates must have a valid time set, ";

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      const errorMessage = Object.values(newErrors)
        .join(" ")
        .replace(/,\s*$/, "");
      alert(errorMessage + " can not be empty");
      return false;
    }

    return true;
  };

  const submitData = async () => {
    if (!validate()) return;

    onSubmit();
    try {
      const formattedDates = formatDatesForAPI(selectedDatesByMonth);

      const res = await fetch("/api/assignBus", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cityOne,
          cityTwo,
          cityOneAmh,
          cityTwoAmh,
          busCode,
          driver,
          suportive,
          price,
          selectedDatesByMonth: formattedDates,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Something went wrong");

      alert("Bus assigned successfully!");

      // reset just like original
      setCityOne("");
      setCityTwo("");
      setBusCode("");
      setDriver("");
      setSuportive("");
      setPrice("");
      setSelectedDatesByMonth({});
    } catch (error: any) {
      alert(error.message || "Submit error");
    }
  };

  const monthsInSelectedYear =
    selectedDatesKeys.length > 0
      ? [
          ...new Set(
            selectedDatesKeys
              .filter((item) => item.year === selectedYear)
              .map((item) => months[item.month])
          ),
        ]
      : [];

  return (
    <div className=" pt-4">
      <div className="border-1 border-gray-200 shadow-md rounded-md p-4">
        {/* Price + Submit (keeps same layout and classnames) */}
        <PriceAndSubmitBar
          price={price}
          setPrice={setPrice}
          submitData={submitData}
          theme={status.setting?.theme}
          lang={status.setting?.lang}
        />

        {/* Year selector + Month selector (exact layout preserved) */}
        <div className="flex items-start space-x-4">
          <div>
            <YearSelector
              selectedYear={selectedYear}
              handleChangeYear={handleChangeYear}
              yearOptions={yearOptions}
              theme={status.setting?.theme}
              lang={status.setting?.lang}
            />
          </div>

          <div className="w-full overflow-auto">
            <MonthSelector
              months={months}
              selectedMonth={selectedMonth}
              handleMonthClick={handleMonthClick}
              selectedDatesKeys={selectedDatesKeys}
              selectedYear={selectedYear}
              theme={status.setting?.theme}
              lang={status.setting?.lang}
              monthsInSelectedYear={monthsInSelectedYear}
            />
          </div>
        </div>

        <div className="mt-4 overflow-auto">
          <Calendar
            selectedMonth={selectedMonth}
            selectedYear={selectedYear}
            selectedDatesByMonth={selectedDatesByMonth}
            setSelectedDatesByMonth={setSelectedDatesByMonth}
            handleRemoveDate={handleRemoveDate}
            theme={status.setting?.theme}
            lang={status.setting?.lang}
          />
        </div>
      </div>
    </div>
  );
}
