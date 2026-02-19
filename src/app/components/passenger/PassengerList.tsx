"use client";
import React from "react";
import Image from "next/image";
import {
  formatEthiopianTime,
  parseAmPmTime,
  formatGreg12Hour,
} from "@/tools/constants";

// Define the passenger type
interface Passenger {
  full_name: string;
  tiket_number: string;
  seat_number: string;
  tiketed_date: string;
  payment_type: string;
  tiket_optained_at: string;
  travel_status: string;
  payer_full_name: string;
  pay_account: string;
}

// Define the status type (partial, you can extend as needed)
interface Status {
  setting?: {
    lang?: "en" | "am";
    theme?: "light" | "dark";
  };
}

// Define props for the component
interface PassengerListProps {
  status: Status;
  passengers: Passenger[];
  isInfo: number | null;
  setIsInfo: React.Dispatch<React.SetStateAction<number | null>>;
  isVisibleInfo: number | null;
  setIsVisibleInfo: React.Dispatch<React.SetStateAction<number | null>>;
  isCross: boolean;
  setIsCross: React.Dispatch<React.SetStateAction<boolean>>;
  setPassengers: React.Dispatch<React.SetStateAction<Passenger[]>>;
  busCode: string | null;
}

export default function PassengerList({
  status,
  passengers,
  isInfo,
  setIsInfo,
  isVisibleInfo,
  setIsVisibleInfo,
  isCross,
  setIsCross,
  setPassengers,
  busCode,
}: PassengerListProps) {
  const handleCross = () => setIsCross(!isCross);

  const handleVisibility = (index: number) =>
    setIsVisibleInfo(index === isVisibleInfo ? null : index);

  const cancelTravel = async (passenger: Passenger) => {
    const confirmDelete = window.confirm(
      status.setting?.lang === "en"
        ? "Are you sure you want to cancel this travel?"
        : "እርግጠኛ ነህ ይህን ጉዞ ማሰረዝ ይፈልጋሉ?",
    );
    if (!confirmDelete) return;

    try {
      const res = await fetch("/api/deleteTravelRecord", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bus_code: busCode,
          tiket_number: passenger.tiket_number,
          seat_number: passenger.seat_number,
        }),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        alert(
          status.setting?.lang === "en"
            ? "Travel canceled successfully"
            : "ጉዞ ተሰርዟል",
        );
        setPassengers((prev) =>
          prev.filter((p) => p.tiket_number !== passenger.tiket_number),
        );
      } else {
        alert(
          status.setting?.lang === "en"
            ? data.error || "Failed to cancel travel"
            : data.error || "ጉዞ ማሰረዝ አልተሳካምም",
        );
      }
    } catch {
      alert(status.setting?.lang === "en" ? "Network error" : "የኔትዎርክ ስህተት");
    }
  };

  return (
    <div className="w-full sm:mt-8 md:mt-0">
      <div className="flex justify-center">
        <div className="p-4 space-y-2 overflow-x-auto">
          <div
            className={`w-full md:h-[370px] overflow-y-auto pb-10 ${
              passengers.length * 48 < 370 ? "pb-10" : ""
            } ${status.setting?.theme === "light" ? "bg-white" : "bg-black"}`}
          >
            {/** For no data available */}
            {passengers.length === 0 && (
              <div>
                {status.setting?.lang === "en"
                  ? "No data available"
                  : "ምንም መረጃ የለም"}
              </div>
            )}
            {/** Passenger list */}
            {passengers.map((passenger, index) => (
              <div key={index} className="pb-1 text-black relative">
                <div
                  className={`flex space-x-1 sm:space-x-2 ${
                    index % 2 === 0 ? "bg-[#faefc3]" : "bg-[#e9cdcd]"
                  }`}
                >
                  <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[45px] md:w-[90px] text-[12px] sm:text-[16px] md:text-[16px]">
                    {index + 1}
                  </p>

                  <p className="border border-gray-300 rounded-sm flex justify-between items-center w-[162px] md:w-[264px] text-[12px] sm:text-[16px] md:text-[16px] px-0.5">
                    <span>{passenger.full_name}</span>
                    <Image
                      onClick={() => handleVisibility(index)}
                      onMouseEnter={() => setIsInfo(index)}
                      onMouseLeave={() => setIsInfo(null)}
                      className="cursor-pointer"
                      src={
                        isInfo === index
                          ? "/assets/icons/info_circl_hover.svg"
                          : "/assets/icons/info_circl.svg"
                      }
                      alt="info"
                      width={20}
                      height={20}
                    />
                  </p>

                  {isVisibleInfo === index && (
                    <div
                      className={`absolute left-0 top-full mt-1 w-auto border border-gray-300 rounded-md shadow-lg p-3 ${
                        status.setting?.theme === "light"
                          ? "bg-white text-black"
                          : "bg-gray-600 text-white"
                      } z-10`}
                    >
                      <div className="flex justify-end pb-2">
                        <Image
                          onClick={() => setIsVisibleInfo(null)}
                          onMouseEnter={handleCross}
                          onMouseLeave={handleCross}
                          className="cursor-pointer"
                          src={
                            isCross
                              ? "/assets/icons/cross_close_hover.svg"
                              : "/assets/icons/cross_close.svg"
                          }
                          alt="x"
                          width={12}
                          height={12}
                        />
                      </div>
                      <div className="flex justify-between space-x-4">
                        <div className="flex items-center">
                          <div className="border h-[50px] w-[50px] flex justify-center rounded-full">
                            <Image
                              src={
                                status.setting?.theme === "light"
                                  ? "/assets/images/person_call.svg"
                                  : "/assets/images/person_call_white.svg"
                              }
                              alt="person"
                              width={30}
                              height={30}
                            />
                          </div>
                        </div>
                        <div>
                          <p className="text-center pb-2 font-semibold">
                            {passenger.full_name}
                          </p>
                          <div className="flex space-x-3">
                            <Image
                              src={
                                status.setting?.theme === "light"
                                  ? "/assets/icons/tiket_time.svg"
                                  : "/assets/icons/tiket_time_white.svg"
                              }
                              alt="tiket"
                              width={24}
                              height={24}
                            />
                            <p className="space-x-3">
                              <span>
                                {status.setting?.lang === "en"
                                  ? formatGreg12Hour(
                                      new Date(passenger.tiketed_date),
                                    )
                                  : formatEthiopianTime(
                                      parseAmPmTime(
                                        formatGreg12Hour(
                                          new Date(passenger.tiketed_date),
                                        ),
                                      ),
                                    )}
                              </span>{" "}
                              <span className="underline underline-offset-2 decoration-blue-500 text-blue-500">
                                {passenger.payment_type}{" "}
                                <span className="italic">
                                  ({passenger.tiket_optained_at})
                                </span>
                              </span>{" "}
                              {passenger.travel_status}
                            </p>
                          </div>
                          <p className="text-sm italic">
                            {passenger.payer_full_name}({passenger.pay_account})
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  <p className="border border-gray-300 rounded-sm flex justify-center px-2 items-center w-[140px] sm:w-[200px] md:w-[250px] text-[12px] sm:text-[16px] md:text-[16px]">
                    {passenger.tiket_number}
                  </p>
                  <p className="border border-gray-300 rounded-sm flex justify-center px-2 items-center w-[110px] sm:w-[200px] md:w-[250px] text-[12px] sm:text-[16px] md:text-[16px]">
                    {passenger.seat_number}
                  </p>

                  <button
                    onClick={() => cancelTravel(passenger)}
                    className="border border-gray-300 bg-red-500 hover:bg-red-500/80 rounded-sm flex justify-center items-center w-[90px] sm:w-[150px] md:w-[180px] text-[11px] sm:text-[16px] md:text-[16px] cursor-pointer"
                  >
                    {status.setting?.lang === "en"
                      ? "Cancel Travel"
                      : "ጉዞ ይሰርዙ"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
