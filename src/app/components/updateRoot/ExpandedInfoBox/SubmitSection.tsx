import React from "react";

interface Status {
  setting?: {
    lang?: "en" | "am";
  };
}

interface RowData {
  assign_bus_id?: string | number;
}

interface SubmitSectionProps {
  row: RowData;
  status: Status;
  handelSubmit: () => void;
  setRootId: (id: string | number | undefined) => void;
}

const SubmitSection = ({ row, status, handelSubmit, setRootId } : SubmitSectionProps) => {
  return (
    <div className="flex justify-center mt-4">
      <button
        onClick={() => {
          handelSubmit();
          setRootId(row.assign_bus_id);
        }}
        className="bg-[#5376f6] cursor-pointer hover:bg-[#5376f6a0] px-5 rounded-md text-white"
      >
        {status.setting?.lang === "en" ? "Submit" : "ይግባ"}
      </button>
    </div>
  );
};

export default SubmitSection;
