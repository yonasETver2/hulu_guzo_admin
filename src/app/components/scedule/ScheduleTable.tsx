// File: components/Schedule/ScheduleTable.tsx
import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  formatEthiopianDateMonthYear,
  formatDateMonthYear,
  formatEthiopianTime,
  parseAmPmTime,
} from "@/tools/constants";

export default function ScheduleTable({
  status,
  scheduleList,
  handelExcelTwo,
  isExcelTwo,
}: any) {
  return (
    <>
      <div className="w-full">
        <div className="flex justify-center">
          <div className="px-4 pt-4 -mb-3 overflow-x-auto md:mr-1 ">
            <div
              className={`flex w-full space-x-1 sm:space-x-2  ${
                status.setting?.theme === "light" ? "bg-white" : "bg-gray-500"
              }`}
            >
              <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[45px] md:w-[90px] text-[13px] sm:text-[16px] md:text-[16px]">
                {status.setting?.lang === "en" ? "SN" : "ተ.ቁ"}
              </p>
              <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[72px] md:w-[144px] text-[13px] sm:text-[16px] md:text-[16px]">
                {status.setting?.lang === "en" ? "Bus Code" : "የአውቶቢስ ቁጥር"}
              </p>
              <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[100px] md:w-[200px] text-[13px] sm:text-[16px] md:text-[16px]">
                {" "}
                {status.setting?.lang === "en" ? "From" : "ከ"}
              </p>
              <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[90px] md:w-[180px] text-[13px] sm:text-[16px] md:text-[16px]">
                {status.setting?.lang === "en" ? "To" : "እስከ"}
              </p>
              <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[80px] md:w-[160px] text-[13px] sm:text-[16px] md:text-[16px]">
                {status.setting?.lang === "en" ? "Date" : "ቀን"}
              </p>
              <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[80px] md:w-[160px] text-[13px] sm:text-[16px] md:text-[16px]">
                {status.setting?.lang === "en" ? "Time" : "ሰአት"}
              </p>

              <div className="flex justify-center items-center space-x-1 w-[120px] md:w-[180px] border border-gray-300 rounded-sm">
                <p className="  flex justify-center items-center  text-[13px] sm:text-[16px] md:text-[16px] ">
                  {status.setting?.lang === "en" ? " #Pass." : "#ተጓዥ"}
                </p>
                <Image
                  className="cursor-pointer"
                  onMouseEnter={handelExcelTwo}
                  onMouseLeave={handelExcelTwo}
                  src={
                    isExcelTwo === false
                      ? status.setting?.theme === "light"
                        ? "/assets/icons/excel.svg"
                        : "/assets/icons/excel_white.svg"
                      : "/assets/icons/excel_hover.svg"
                  }
                  alt="excel"
                  width={12}
                  height={12}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full ">
        <div className="flex justify-center">
          <div className="p-4 space-y-2 overflow-x-auto">
            <div
              className={`w-full md:h-[250px] overflow-y-auto  ${
                status.setting?.theme === "light" ? "bg-white" : "bg-gray-900"
              }`}
            >
              {scheduleList.length > 0 ? (
                scheduleList.map((item: any, index: number) => (
                  <div key={index} className="pb-1 text-black">
                    <div
                      className={`flex space-x-1 sm:space-x-2 ${
                        index % 2 === 0 ? "bg-[#faefc3]" : "bg-[#e9cdcd]"
                      }`}
                    >
                      <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[45px] md:w-[90px] text-[13px] sm:text-[16px] md:text-[16px]">
                        {index + 1}
                      </p>
                      <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[72px] md:w-[144px] text-[13px] sm:text-[16px] md:text-[16px]">
                        {item.bus_code}
                      </p>
                      <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[100px] md:w-[200px] text-[13px] sm:text-[16px] md:text-[16px]">
                        {status.setting?.lang === "en"
                          ? item.source_city
                          : item.source_city_amh}
                      </p>
                      <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[90px] md:w-[180px] text-[13px] sm:text-[16px] md:text-[16px]">
                        {status.setting?.lang === "en"
                          ? item.destination_city
                          : item.destination_city_amh}
                      </p>
                      <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[80px] md:w-[160px] text-[13px] sm:text-[16px] md:text-[16px]">
                        {status.setting?.lang === "en"
                          ? formatDateMonthYear(new Date(item.travel_date))
                          : formatEthiopianDateMonthYear(
                              new Date(item.travel_date)
                            )}
                      </p>
                      <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[80px] md:w-[160px] text-[13px] sm:text-[16px] md:text-[16px]">
                        {status.setting?.lang === "en"
                          ? item.travel_time
                          : formatEthiopianTime(
                              parseAmPmTime(item.travel_time)
                            )}
                      </p>
                      <div className="flex justify-between items-center space-x-1 w-[120px] md:w-[180px] border border-gray-300 rounded-sm ">
                        <p className="text-center text-[13px] sm:text-[16px] md:text-[16px] w-[90%]">
                          {item.number_of_passengers}
                        </p>

                        <div className="bg-white h-full px-1 flex justify-center cursor-pointer hover:bg-[#5376f6a0]">
                          <Link
                            className="flex items-center"
                            href={{
                              pathname: "/components/passenger",
                              query: {
                                bus_code: item.bus_code,
                                source_city: item.source_city,
                                destination_city: item.destination_city,
                                source_city_amh: item.source_city_amh,
                                destination_city_amh: item.destination_city_amh,
                                travel_date: (() => {
                                  const d = new Date(item.travel_date);
                                  return `${d.getFullYear()}-${(
                                    d.getMonth() + 1
                                  )
                                    .toString()
                                    .padStart(2, "0")}-${d
                                    .getDate()
                                    .toString()
                                    .padStart(2, "0")}`;
                                })(),
                                travel_time: (() => {
                                  const [time, modifier] = item.travel_time
                                    .trim()
                                    .split(" ");
                                  let [hours, minutes] = time
                                    .split(":")
                                    .map(Number);
                                  if (
                                    modifier.toUpperCase() === "PM" &&
                                    hours < 12
                                  )
                                    hours += 12;
                                  if (
                                    modifier.toUpperCase() === "AM" &&
                                    hours === 12
                                  )
                                    hours = 0;
                                  return `${hours
                                    .toString()
                                    .padStart(2, "0")}:${minutes
                                    .toString()
                                    .padStart(2, "0")}:00`;
                                })(),
                              },
                            }}
                          >
                            <Image
                              className="cursor-pointer"
                              src="/assets/images/person_call.svg"
                              alt="person"
                              width={12}
                              height={12}
                            />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="p-4">
                  {" "}
                  {status.setting?.lang === "en"
                    ? "No schedule available."
                    : "ምንም አይነት መረሃግብር የለም"}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
