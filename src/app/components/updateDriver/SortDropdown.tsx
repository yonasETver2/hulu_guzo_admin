// /components/updateDriver/SortDropdown.tsx
import Image from "next/image";

interface Status {
  setting?: {
    theme?: "light" | "dark";
    lang?: "en" | string;
  };
}

interface SortItem {
  key: string;
  list: string;
}

interface SortDropdownProps {
  isOpenSort: boolean;
  toggleDropdownSort: () => void;
  sort: SortItem[];
  sortDirections: Record<string, "asc" | "desc">;
  sortIndex: number | null;
  handleSortClick: (sortItem: SortItem, index: number) => void;
  status: Status;
}

export default function SortDropdown({
  isOpenSort,
  toggleDropdownSort,
  sort,
  sortDirections,
  sortIndex,
  handleSortClick,
  status,
}: SortDropdownProps) {
  return (
    <div
      className={`sticky s-top ff-top top-40 sm:top-40 md:top-30 lg:top-35 z-30 ${
        status.setting?.theme === "light" ? "bg-white" : "bg-black"
      } `}
    >
      <div className={`sticky top-20 lg:top-17`}>
        <div className="flex justify-center ">
          <div className="w-full md:w-[940px] space-y-3">
            <div className="flex justify-between items-center w-full"></div>
            {/* Sort and Filter */}
            <div className="flex justify-end py-4 space-x-4">
              {/* Sort  */}
              <div>
                <div
                  className={`sor_fil_width w-40 flex justify-between items-center border border-gray-400 px-2 pr-3 rounded-md ${
                    status.setting?.theme === "light"
                      ? "bg-gray-50"
                      : "bg-gray-900"
                  }`}
                >
                  <p>{status.setting?.lang === "en" ? "Sort" : "ደርዝ"}</p>
                  <Image
                    onClick={toggleDropdownSort}
                    className={`transition-transform duration-200 ${
                      isOpenSort ? "rotate-270" : "rotate-90"
                    } cursor-pointer`}
                    src="/assets/icons/arrow_right.png"
                    width={8}
                    height={8}
                    alt="arrow"
                  />
                </div>
                {isOpenSort && (
                  <div
                    className={`absolute z-40 sor_fil_width w-40 p-2 mt-2 border  ${
                      status.setting?.theme === "light"
                        ? "border-gray-400 rounded-md bg-gray-50"
                        : "bg-gray-600"
                    } shadow-md`}
                  >
                    {sort.map((sortItem, index) => (
                      <div
                        key={index}
                        className={`flex justify-between p-2 hover:border-l-4 hover:border-[#5376f6] ${
                          status.setting?.theme === "light"
                            ? "hover:bg-[#f0f4ff]"
                            : "hover:bg-[#9cb1fa]"
                        } cursor-pointer`}
                      >
                        <p>{sortItem.list}</p>
                        <button
                          onClick={() => handleSortClick(sortItem, index)}
                          className="flex cursor-pointer hover:text-[#5376f6]"
                        >
                          {sortIndex === index ? (
                            sortDirections[sortItem.key] === "asc" ? (
                              <span className="text-blue-500 text-xl">↓ </span>
                            ) : (
                              <span className="text-blue-500 text-xl">↑ </span>
                            )
                          ) : (
                            "↕"
                          )}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        {/* Table Header */}
        <div className="flex justify-center">
          <div className="overflow-x-auto md:mr-1">
            <div
              className={`flex w-full space-x-1 sm:space-x-2 ${
                status.setting?.theme === "light"
                  ? "bg-gray-200"
                  : "bg-gray-500"
              }`}
            >
              <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[90px] text-[13px] sm:text-[16px]">
                {status.setting?.lang === "en" ? "SN" : "ተ.ቁ"}
              </p>
              <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[160px] text-[13px] sm:text-[16px]">
                {status.setting?.lang === "en" ? "ID Code" : "የአይዲ መለያ"}
              </p>
              <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[200px] md:w-[250px] text-[13px] sm:text-[16px]">
                {status.setting?.lang === "en" ? "Full Name" : "ሙሉ ስም"}
              </p>
              <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[180px] md:w-[250px] text-[13px] sm:text-[16px]">
                {status.setting?.lang === "en" ? "Sex" : "ፆታ"}
              </p>
              <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[160px] text-[13px] sm:text-[16px]">
                {status.setting?.lang === "en" ? "Date of hiered " : "የቅጥር ቀን"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
