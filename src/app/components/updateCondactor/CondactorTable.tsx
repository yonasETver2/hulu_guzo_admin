// /components/updateCondactor/CondactorTable.tsx
import Image from "next/image";
import CondactorForm from "./CondactorForm";
import {
  formatEthiopianDateNoWeekDay,
  formatGregorianDateNoWeekDay,
} from "@/tools/constants";

interface CondactorTableProps {
  status: {
    setting?: {
      theme?: string;
      lang?: string;
    };
  };
  condactorList: Array<{
    supportive_id: string;
    first_name: string;
    middel_name: string;
    last_name: string;
    first_name_amh: string;
    middel_name_amh: string;
    last_name_amh: string;
    sex: string;
    date_of_hired: string | Date;
  }>;
  loading: boolean;
  error?: string | null;
  isVisibleInfo: number | null;
  setIsVisibleInfo: (index: number | null) => void;
  isPencil: number | null;
  handelPencil: (index: number | null) => void;
  handleStaffChange: (row: any, index: number) => void;
  isCross: boolean;
  setIsCross: (value: boolean) => void;
  form: any;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

export default function CondactorTable({
  status,
  condactorList,
  loading,
  error,
  isVisibleInfo,
  setIsVisibleInfo,
  isPencil,
  handelPencil,
  handleStaffChange,
  isCross,
  setIsCross,
  form,
  onSubmit,
}: CondactorTableProps) {
  return (
    <div className="w-full up-li-top mt-18 md:mt-0 lg:mt-3">
      <div className="flex justify-center text-black">
        <div className="py-2 space-y-2 overflow-x-auto">
          <div
            className={`w-full md:h-[360px] overflow-y-auto ${
              status.setting?.theme === "light" ? "bg-white" : "bg-black"
            }`}
          >
            {loading ? (
              <div className="text-center py-10 text-gray-500">
                {status.setting?.lang === "en"
                  ? "Loading condactors..."
                  : "ረዳቶችን በመጫን ላይ..."}
              </div>
            ) : error ? (
              <div className="text-center py-10 text-red-500">{error}</div>
            ) : condactorList.length === 0 ? (
              <div className="text-center py-10 text-gray-400">
                {status.setting?.lang === "en"
                  ? "No condactors found."
                  : "ምንም ረዳት አልተገኘም።"}
              </div>
            ) : (
              condactorList.map((row, index) => (
                <div key={index} className="relative pb-1">
                  {/* row bar / unchanged layout */}
                  <div
                    className={`pb-2 ${
                      index % 2 === 0 ? "bg-[#faefc3]" : "bg-[#e9cdcd]"
                    }`}
                  >
                    <div className={`flex space-x-1 sm:space-x-2 `}>
                      <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[90px] text-[13px] sm:text-[16px]">
                        {index + 1}
                      </p>
                      <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[160px] text-[13px] sm:text-[16px]">
                        {row.supportive_id}
                      </p>
                      <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[200px] md:w-[250px] text-[13px] sm:text-[16px]">
                        {status.setting?.lang === "en"
                          ? row.first_name +
                            " " +
                            row.middel_name +
                            " " +
                            row.last_name
                          : row.first_name_amh +
                            " " +
                            row.middel_name_amh +
                            " " +
                            row.last_name_amh}
                      </p>
                      <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[180px] md:w-[250px] text-[13px] sm:text-[16px]">
                        {status.setting?.lang === "en"
                          ? row.sex.charAt(0).toUpperCase() +
                            row.sex.slice(1).toLowerCase()
                          : row.sex === "male"
                          ? "ወንድ"
                          : "ሴት"}
                        {}
                      </p>
                      <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[160px] text-[13px] sm:text-[16px]">
                        {status.setting?.lang === "en"
                          ? formatGregorianDateNoWeekDay(
                              new Date(row.date_of_hired)
                            )
                          : formatEthiopianDateNoWeekDay(
                              new Date(row.date_of_hired)
                            )}
                      </p>
                    </div>
                    <div className="flex space-x-3 justify-center  mt-2">
                      <Image
                        className="cursor-pointer"
                        onClick={() => handleStaffChange(row, index)}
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
                        //onClick={}
                        className="bg-[#fa4336] px-5 hover:bg-[#fa4336c0] rounded-md cursor-pointer text-[13px] sm:text-[16px] "
                      >
                        {" "}
                        {status.setting?.lang === "en" ? "Remove" : "ማጥፍት"}
                      </button>
                    </div>
                  </div>

                  {/* Expanded form */}
                  {isVisibleInfo === index && (
                    <CondactorForm
                      row={{
                        ...row,
                        national_id: (row as any).national_id || "", 
                      }}
                      isCross={isCross}
                      setIsCross={setIsCross}
                      close={() => setIsVisibleInfo(null)}
                      submit={onSubmit}
                      status={status}
                      form={form}
                    />
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
