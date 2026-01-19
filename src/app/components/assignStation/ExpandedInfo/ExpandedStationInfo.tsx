import Image from "next/image";
import React from "react";

/* -------------------- Types -------------------- */
interface OtherStation {
  name?: string;
  lat?: number;
  long?: number;
}

interface ExtraInfo {
  distance?: number;
  duration?: number;
  boarding?: string;
  latBording?: number;
  longBording?: number;
  otherStations: OtherStation[];
}

interface ExpandedStationInfoProps {
  index: number;
  status: any;
  editStation: number | null;
  editClick: boolean;
  crossHover: number | null;
  isOpenForm: number| null;
  row: any;
  otherStationCount: number;
  extraInfo: ExtraInfo;
  handelCrossHover: (index: number | null) => void;
  handelFormOpen: (index: number | null) => void;
  handleExtraFieldChange: (field: string, value: any) => void;
  setExtraInfo: (info: ExtraInfo) => void;
  handleOtherStationChange: (value: number) => void;
  handleOtherStationNameChange: (index: number, value: string) => void;
  handleOtherStationLatChange: (index: number, value: string) => void;
  handleOtherStationLongChange: (index: number, value: string) => void;
  handelSubmit: (source: string, destination: string) => void;
}

/* -------------------- Component -------------------- */
export default function ExpandedStationInfo({
  index,
  status,
  editStation,
  editClick,
  crossHover,
  isOpenForm,
  row,
  otherStationCount,
  extraInfo,
  handelCrossHover,
  handelFormOpen,
  handleExtraFieldChange,
  setExtraInfo,
  handleOtherStationChange,
  handleOtherStationNameChange,
  handleOtherStationLatChange,
  handleOtherStationLongChange,
  handelSubmit,
}: ExpandedStationInfoProps) {
  if (isOpenForm !== index) return null;

  return (
    <div
      className={`w-full md:w-[940px] ${
        editStation === index + 1
          ? "bg-yellow-500 text-black"
          : status.setting?.theme === "light"
          ? "bg-gray-50 text-black"
          : "bg-gray-600 text-white"
      }`}
    >
      <div className="pt-1">
        <div className="pb-3">
          {/* Header */}
          <div className="flex justify-between p-2">
            <p className="text-[14px]">
              {editStation === index + 1
                ? status.setting?.lang === "en"
                  ? "Edit"
                  : "ለውጥ"
                : status.setting?.lang === "en"
                ? "Add"
                : "ይጨመር"}
            </p>
            <button
              onMouseEnter={() => handelCrossHover(index)}
              onMouseLeave={() => handelCrossHover(null)}
              onClick={() => handelFormOpen(null)}
              className="cursor-pointer"
            >
              <Image
                src={
                  crossHover === index
                    ? "/assets/icons/cross_close_hover.svg"
                    : "/assets/icons/cross_close.svg"
                }
                alt="x"
                width={10}
                height={10}
              />
            </button>
          </div>

          {/* Extra Information Box */}
          <div className="px-4 rounded-md shadow-md">
            <div className="border-1 border-gray-200 rounded-md">
              <div
                className={`py-2 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 px-4 ${
                  editStation === index + 1
                    ? "bg-yellow-300"
                    : status.setting?.theme === "light"
                    ? "bg-gray-100 "
                    : "bg-gray-700 "
                }`}
              >
                {/* Distance */}
                <div className="flex flex-col">
                  <p className="text-[12px]">
                    {status.setting?.lang === "en" ? "Distance" : "ርቀት"}
                  </p>
                  <input
                    type="number"
                    placeholder={status.setting?.lang === "en" ? "km" : "ኪሜ"}
                    className="w-full border border-gray-300 rounded-md px-2 py-1 text-xs"
                    onChange={(e) =>
                      handleExtraFieldChange("distance", Number(e.target.value))
                    }
                  />
                </div>

                {/* Duration */}
                <div className="flex flex-col">
                  <p className="text-[12px]">
                    {status.setting?.lang === "en" ? "Duration" : "ቆይታ"}
                  </p>
                  <input
                    type="number"
                    placeholder={status.setting?.lang === "en" ? "hrs" : "ሰአት"}
                    className="w-full border border-gray-300 rounded-md px-2 py-1 text-xs"
                    onChange={(e) =>
                      handleExtraFieldChange("duration", Number(e.target.value))
                    }
                  />
                </div>

                {/* Boarding */}
                <div
                  className={`border-1 p-2 border-gray-300 ${
                    editClick
                      ? "bg-yellow-600"
                      : status.setting?.theme === "light"
                      ? "bg-gray-100"
                      : "bg-gray-700"
                  }`}
                >
                  <div className="flex flex-col">
                    <p className="text-[12px]">
                      {status.setting?.lang === "en"
                        ? "Boarding"
                        : "መነሻ ጣቢያ"}
                    </p>
                    <input
                      type="text"
                      placeholder={
                        status.setting?.lang === "en"
                          ? "Station name"
                          : "የጣቢያ ስም"
                      }
                      className="w-full border border-gray-300 rounded-md px-2 py-1 text-xs"
                      onChange={(e) =>
                        handleExtraFieldChange("boarding", e.target.value)
                      }
                    />
                  </div>

                  {/* GPS */}
                  <div className="pt-2">
                    <p className="text-[12px]">GPS location</p>
                    <div className="flex space-x-2">
                      <input
                        className="border border-gray-300 w-1/2 rounded-md px-2 py-1 text-xs"
                        type="number"
                        placeholder="Lat"
                        onChange={(e) =>
                          setExtraInfo({
                            ...extraInfo,
                            latBording: Number(e.target.value),
                          })
                        }
                      />
                      <input
                        className="border border-gray-300 w-1/2 rounded-md px-2 py-1 text-xs"
                        type="number"
                        placeholder="Long"
                        onChange={(e) =>
                          setExtraInfo({
                            ...extraInfo,
                            longBording: Number(e.target.value),
                          })
                        }
                      />
                    </div>
                  </div>
                </div>

                {/* Other station count */}
                <div className="flex flex-col">
                  <p className="text-[12px]">
                    {status.setting?.lang === "en"
                      ? "#Other boarding"
                      : "#ሌላ ጣቢያ"}
                  </p>
                  <input
                    type="number"
                    value={extraInfo.otherStations.length}
                    onChange={(e) =>
                      handleOtherStationChange(Number(e.target.value))
                    }
                    className="w-full border border-gray-300 rounded-md px-2 py-1 text-xs"
                  />
                </div>
              </div>

              {/* Render other stations dynamically */}
              {extraInfo.otherStations.length > 0 && (
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 px-4 pb-4 max-h-[150px] overflow-y-auto">
                  {extraInfo.otherStations.map((station, i) => (
                    <div
                      key={i}
                      className={`flex flex-col border border-gray-300 p-2 ${
                        editClick
                          ? "bg-yellow-600"
                          : status.setting?.theme === "light"
                          ? "bg-gray-100"
                          : "bg-gray-700"
                      }`}
                    >
                      <p className="text-[12px]">
                        {status.setting?.lang === "en"
                          ? "Other station"
                          : "ሌላ ጣቢያ"}{" "}
                        {i + 1}
                      </p>
                      <input
                        type="text"
                        onChange={(e) =>
                          handleOtherStationNameChange(i, e.target.value)
                        }
                        className="w-full border border-gray-300 rounded-md px-2 py-1 text-xs"
                      />
                      <p className="text-[12px] pt-2">
                        GPS location station {i + 1}
                      </p>
                      <div className="flex space-x-2">
                        <input
                          type="number"
                          placeholder="Lat"
                          className="w-1/2 border border-gray-300 rounded-md px-2 py-1 text-xs"
                          onChange={(e) =>
                            handleOtherStationLatChange(
                              i,
                              e.target.value
                            )
                          }
                        />
                        <input
                          type="number"
                          placeholder="Long"
                          className="w-1/2 border border-gray-300 rounded-md px-2 py-1 text-xs"
                          onChange={(e) =>
                            handleOtherStationLongChange(
                              i,
                              e.target.value
                            )
                          }
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Submit button */}
            <div className="flex justify-center py-4">
              <button
                className="cursor-pointer px-4 bg-[#5376f6] hover:bg-[#6d8cf8] rounded-md text-white"
                onClick={() =>
                  handelSubmit(row.source_city, row.destination_city)
                }
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
