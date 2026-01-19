"use client";
import React from "react";
import { useGlobalState } from "@/app/globalContext/GlobalState";
import { useBusForm } from "./hooks/useBusForm";

export default function BusForm() {
  const { status } = useGlobalState();
  const {
    plate,
    busCode,
    busType,
    passSeat,
    errors,
    isOpenBusType,
    busTypeName,
    toggleDropdownBusType,
    handleBusSelect,
    setPlate,
    setBusCode,
    handleSubmit,
  } = useBusForm();

  return (
    <div className="፟">
      <p
        className={`fixed pt-12 ${
          status.setting?.theme === "light" ? "bg-white" : "bg-black"
        } w-full text-lg sm:text-2xl font-semibold text-center`}
      >
        {status.setting?.lang === "en" ? "Register Bus" : "አውቶቢስ ይመዝግቡ"}
      </p>
      <div className="flex justify-center px-4">
        <form
          onSubmit={handleSubmit}
          className="mt-28 space-y-3 w-full  md:h-[360px] md:w-[80%]  overflow-y-auto border border-gray-300 shadow-md rounded-md p-4"
        >
          <div className="space-y-4 md:space-y-0 md:flex md:justify-between md:pb-3 ">
            {/* Plate */}
            <div className="md:w-[48%]">
              <label className="block mb-1">
                {status.setting?.lang === "en" ? "Plate Number" : "ታርጋ ቁጥር"}
              </label>
              <input
                value={plate}
                placeholder={status.setting?.lang === "en" ? "Enter bus plate number" : "የአውቶቢስ የታርጋ ቁጥር ይመዝግቡ"}
                onChange={(e) => setPlate(e.target.value)}
                className="border border-gray-300 p-2 rounded-md w-full"
              />
              {errors.plate && (
                <p className="text-red-500 text-sm">{errors.plate}</p>
              )}
            </div>

            {/* Bus Code */}
            <div className="md:w-[48%]">
              <label className="block mb-1">
                {status.setting?.lang === "en" ? "Bus Code" : "የአውቶቢስ ቁጥር"}
              </label>
              <input
                value={busCode}
                placeholder={status.setting?.lang === "en" ? "Enter bus side code" : "የአውቶቢስ የጎን ቁጥር ይመዝጉቡ"}
                onChange={(e) => setBusCode(e.target.value)}
                className="border border-gray-300 p-2 rounded-md w-full"
              />
              {errors.busCode && (
                <p className="text-red-500 text-sm">{errors.busCode}</p>
              )}
            </div>
          </div>

          {/* Bus Type Dropdown */}
          <div className="w-full relative">
            <label className="block mb-1">
              {status.setting?.lang === "en" ? "Bus Type" : "የአውቶቢስ አይነት"}
            </label>
            <div
              onClick={toggleDropdownBusType}
              className={`flex justify-between items-center border border-gray-400 px-2 py-2 rounded-md w-full cursor-pointer ${
                status.setting?.theme === "light"
                  ? "bg-white"
                  : "bg-gray-900 text-white"
              }`}
            >
              <span>
                {busType ||
                  (status.setting?.lang === "en"
                    ? "Select Bus Type"
                    : "የአውቶቢስ አይነት ይምረጡ")}
              </span>
            </div>
            {isOpenBusType && (
              <div className="absolute z-30 w-full mt-1 border border-gray-400 rounded-md shadow-md bg-gray-50">
                {busTypeName.map((busItem, index) => (
                  <div
                    key={index}
                    onClick={() => handleBusSelect(busItem.option)}
                    className="p-2 hover:bg-[#5376f6b0] cursor-pointer"
                  >
                    {busItem.option}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Passenger Seat */}
          <div>
            <label className="block mb-1">
              {status.setting?.lang === "en" ? "Passenger Seat" : "የተሳፋሪ ወንበር"}
            </label>
            <input
              type="number"
              value={passSeat}
              readOnly
              className="border border-gray-300 p-2 rounded-md w-full"
            />
            {errors.passSeat && (
              <p className="text-red-500 text-sm">{errors.passSeat}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full p-2 bg-[#5376f6] hover:bg-[#5376f6a0] rounded-md text-white"
          >
            {status.setting?.lang === "en" ? "Submit" : "ያስገቡ"}
          </button>
        </form>
      </div>
    </div>
  );
}
