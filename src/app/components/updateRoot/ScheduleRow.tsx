import Image from "next/image";
import {
  formatEthiopianLocalDate,
  formatGregorianWithTime,
  formatEthiopianDateMonthYear,
  formatEthiopianTime,
  parseAmPmTime,
} from "@/tools/constants";

interface ScheduleRowProps {
  row: any; // Replace 'any' with your actual row type
  index: number;
  status: any; // Replace with your type
  isPencil: number | null;
  handleVisibility: (index: number) => void;
  handelPencil: (index: number | null) => void;
  handleRemove: (row: any) => void;
  handleBusStatusChange: (row: any, status: string) => void;
}

const ScheduleRow: React.FC<ScheduleRowProps> = ({
  row,
  index,
  status,
  isPencil,
  handleVisibility,
  handelPencil,
  handleRemove,
  handleBusStatusChange,
}) => {
  const bgColor = index % 2 === 0 ? "bg-[#faefc3]" : "bg-[#e9cdcd]";

  return (
    <div className={`pb-2 ${bgColor}`}>
      {/* Row data */}
      <div className="flex space-x-1 sm:space-x-2">
        <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[90px] text-[13px] sm:text-[16px]">
          {index + 1}
        </p>
        <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[160px] text-[13px] sm:text-[16px]">
          {row.bus_code}
        </p>
        <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[200px] md:w-[250px] text-[13px] sm:text-[16px]">
          {status.setting?.lang === "en"
            ? row.source_city
            : row.source_city_amh}
        </p>
        <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[180px] md:w-[250px] text-[13px] sm:text-[16px]">
          {status.setting?.lang === "en"
            ? row.destination_city
            : row.destination_city_amh}
        </p>
        <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[160px] text-[13px] sm:text-[16px]">
          {status.setting?.lang === "en"
            ? row.date_assign
            : formatEthiopianLocalDate(new Date(row.date_assign))}
        </p>
      </div>

      {/* Action buttons */}
      <div className="flex space-x-3 justify-center mt-2">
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
        <button
          onClick={() => handleRemove(row)}
          className="bg-[#f21c1c] hover:bg-[#f87474] px-5 rounded-md cursor-pointer text-[13px] sm:text-[16px]"
        >
          {status.setting?.lang === "en" ? "Remove" : "ማጥፋት"}
        </button>
        <button
          onClick={() => handleBusStatusChange(row, "Suspended")}
          className="bg-[#fabc36] px-5 hover:bg-[#fcd685] rounded-md cursor-pointer text-[13px] sm:text-[16px]"
        >
          {status.setting?.lang === "en" ? "Suspend" : "ማቋረጥ"}
        </button>
        <button
          onClick={() => handleBusStatusChange(row, "Release")}
          className="bg-[#36fa53] px-5 hover:bg-[#8dfc85] rounded-md cursor-pointer text-[13px] sm:text-[16px]"
        >
          {status.setting?.lang === "en" ? "Release" : "ይለቀቅ"}
        </button>
      </div>

      {/* Status info */}
      <div className="flex justify-end px-2 mt-1 italic text-sm">
        <div>
          <div className="flex justify-end">
            <p
              className={` px-2 text-white rounded-tl-lg rounded-br-lg w-[80px] text-center ${
                row.bus_status === "Suspended"
                  ? "bg-[#f7b600]"
                  : row.bus_status === "Release"
                  ? "bg-[#06f229]"
                  : "bg-gray-400"
              }`}
            >
              {status.setting?.lang === "en"
                ? row.bus_status
                : row.bus_status === "Suspended"
                ? "ተቋርጣል"
                : "ተለቋል"}
              {row.bus_status === "Release" && status.setting?.lang === "en"
                ? "d"
                : ""}
            </p>
          </div>
          {(row.bus_status === "Suspended" || row.bus_status === "Release") && (
            <p className="underline decoration-red-500">
              {status.setting?.lang === "en" ? "Status At:" : "የተቀየረበት፡ "}{" "}
              {status.setting?.lang === "en"
                ? formatGregorianWithTime(new Date(row.status_at))
                : ` ${formatEthiopianDateMonthYear(
                    new Date(row.status_at)
                  )}፣ ${formatEthiopianTime(new Date(row.status_at))} `}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScheduleRow;
