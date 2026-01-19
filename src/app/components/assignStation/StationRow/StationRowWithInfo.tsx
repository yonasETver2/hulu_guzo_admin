import Image from "next/image";
import React from "react";
import ExpandedStationInfo from "../ExpandedInfo/ExpandedStationInfo";

interface StationRowWithInfoProps {
  index: number;
  row: any;
  status: any;
  isOpenForm: number | null;
  editStation: number | null;
  editClick: boolean;
  crossHover: number | null;
  isPencil: number | null;
  extraInfo: any;
  otherStationCount: number;
  handelFormOpen: (index: number | null) => void;
  handelEditStation: (index: number) => void;
  handleVisibility: (index: number) => void;
  handelPencil: (index: number | null) => void;
  handelCrossHover: (index: number | null) => void;
  handelSubmit: (source: string, destination: string) => void;
  handleExtraFieldChange: (field: string, value: any) => void;
  handleOtherStationChange: (value: number) => void;
  handleOtherStationNameChange: (index: number, value: string) => void;
  handleOtherStationLatChange: (index: number, value: string) => void;
  handleOtherStationLongChange: (index: number, value: string) => void;
  setExtraInfo: (data: any) => void;
}

export default function StationRowWithInfo({
  index,
  row,
  status,
  isOpenForm,
  editStation,
  editClick,
  crossHover,
  isPencil,
  extraInfo,
  otherStationCount,
  handelFormOpen,
  handelEditStation,
  handleVisibility,
  handelPencil,
  handelCrossHover,
  handelSubmit,
  handleExtraFieldChange,
  handleOtherStationChange,
  handleOtherStationNameChange,
  handleOtherStationLatChange,
  handleOtherStationLongChange,
  setExtraInfo,
}: StationRowWithInfoProps) {
  const rowBg = index % 2 === 0 ? "bg-[#faefc3]" : "bg-[#e9cdcd]";

  return (
    <div className={`${rowBg} pb-2 text-black`}>
      
      {/* Main Row */}
      <div className="flex space-x-1 sm:space-x-2">
        <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[90px] text-[13px] sm:text-[16px]">
          {index + 1}
        </p>

        <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[250px] md:w-[348px] text-[13px] sm:text-[16px]">
          {status.setting?.lang === "en"
            ? row.source_city
            : row.source_city_amh}
        </p>

        <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[250px] md:w-[347px] text-[13px] sm:text-[16px]">
          {status.setting?.lang === "en"
            ? row.destination_city
            : row.destination_city_amh}
        </p>

        {/* Add/Edit Buttons */}
        <div className="w-[150px] flex space-x-1 sm:space-x-3 justify-end sm:pr-2">
          <button
            className="px-2 bg-green-400 hover:bg-green-300 rounded-md cursor-pointer text-[13px] sm:text-[16px]"
            onClick={() => handelFormOpen(index)}
          >
            {status.setting?.lang === "en" ? "Add" : "ጨምር"}
          </button>

          <button onClick={() => handelEditStation(index)}>
            <Image
              className="cursor-pointer"
              onClick={() => handleVisibility(index)}
              onMouseEnter={() => handelPencil(index)}
              onMouseLeave={() => handelPencil(null)}
              src={
                isPencil === index
                  ? "/assets/icons/pencil_btn_hover.svg"
                  : "/assets/icons/pencil_btn.svg"
              }
              alt="pencil"
              width={12}
              height={12}
            />
          </button>
        </div>
      </div>

      {/* Expanded Info Box */}
      {isOpenForm === index && (
        <div
          className={`${
            editStation === index + 1
              ? "bg-yellow-500 text-black"
              : status.setting?.theme === "light"
              ? "bg-gray-50 text-black"
              : "bg-gray-600 text-white"
          } mt-2 rounded-md shadow-md`}
        >
          {/* Expanded Station Info Component */}
          <div className="px-4 pb-4 ">
            <ExpandedStationInfo
              index={index}
              status={status}
              editStation={editStation}
              editClick={editClick}
              crossHover={crossHover}
              row={row}
              extraInfo={extraInfo}
              otherStationCount={otherStationCount}
              handelCrossHover={handelCrossHover}
              handelFormOpen={handelFormOpen}
              handleExtraFieldChange={handleExtraFieldChange}
              setExtraInfo={setExtraInfo}
              handleOtherStationChange={handleOtherStationChange}
              handleOtherStationNameChange={handleOtherStationNameChange}
              handleOtherStationLatChange={handleOtherStationLatChange}
              handleOtherStationLongChange={handleOtherStationLongChange}
              handelSubmit={handelSubmit}
              isOpenForm={isOpenForm}
            />
          </div>
        </div>
      )}
    </div>
  );
}
