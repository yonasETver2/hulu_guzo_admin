"use client";

interface Status {
  setting?: {
    lang?: "en" | "am";
    theme?: "light" | "dark";
  };
}

interface RowData {
  date_assign?: string;
  time_assign?: string;
  price_per_seat?: number;
}

interface DateTimePriceSelectorProps {
  status: Status;
  row: RowData;

  currentDate: string;
  setCurrentDate: (value: string) => void;

  currentTime: string;
  setCurrentTime: (value: string) => void;

  newPrice: number | "";
  handelNewPrice: (e: React.ChangeEvent<HTMLInputElement>) => void;
}


export default function DateTimePriceSelector({
  status,
  row,
  currentDate,
  setCurrentDate,
  currentTime,
  setCurrentTime,
  newPrice,
  handelNewPrice,
} : DateTimePriceSelectorProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:space-x-2 space-y-2 sm:space-y-0 mt-2">
      {/* Date */}
      <div className="flex flex-col flex-1">
        <p className="text-[12px] flex justify-between">
          {status.setting?.lang === "en" ? "Date" : "ቀን"}
          <span className="text-[#53c0f6] italic text-[10px] pr-2">
            {status.setting?.lang === "en" ? "old" : "ነባር"} (
            {row.date_assign})
          </span>
        </p>
        <input
          className={`border border-gray-300 p-1 rounded-md w-full ${
            status.setting?.theme === "light" ? "bg-gray-50" : "bg-gray-600"
          }`}
          type="date"
          value={currentDate || ""}
          onChange={(e) => setCurrentDate(e.target.value)}
        />
      </div>

      {/* Time */}
      <div className="flex flex-col flex-1">
        <p className="text-[12px] flex justify-between">
          {status.setting?.lang === "en" ? "Time" : "ሰዐት"}
          <span className="text-[#53c0f6] italic text-[10px] pr-2">
            {status.setting?.lang === "en" ? "old" : "ነባር"} ({row.time_assign})
          </span>
        </p>
        <input
          className={`border border-gray-300 p-1 rounded-md w-full ${
            status.setting?.theme === "light" ? "bg-gray-50" : "bg-gray-600"
          }`}
          type="time"
          value={currentTime || ""}
          onChange={(e) => setCurrentTime(e.target.value)}
        />
      </div>

      {/* Price */}
      <div className="flex flex-col flex-1">
        <p className="text-[12px] flex justify-between">
          {status.setting?.lang === "en" ? "Price" : "ዋጋ"}
          <span className="text-[#53c0f6] italic text-[10px] pr-2">
            {status.setting?.lang === "en" ? "old" : "ነባር"} ({row.price_per_seat})
          </span>
        </p>
        <input
          type="number"
          placeholder={status.setting?.lang === "en" ? "New price" : "አዲስ ዋጋ"}
          value={newPrice || ""}
          onChange={handelNewPrice}
          className={`border border-gray-300 p-1 rounded-md w-full ${
            status.setting?.theme === "light" ? "bg-gray-50" : "bg-gray-600"
          }`}
        />
      </div>
    </div>
  );
}
