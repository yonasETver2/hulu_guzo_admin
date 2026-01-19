"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useGlobalState } from "@/app/globalContext/GlobalState";
import useUserMenu from "@/app/components/commonHooks/menu/useUserMenu";
import MenuToggleButton from "@/app/components/commonHooks/menu/MenuToggleButton";
import SideMenu from "@/app/components/commonHooks/menu/SideMenu";

import { useBusList } from "./hooks/useBusList";
import SortDropdown from "./SortDropdown";
import BusTable from "./BusTable";

type SortKey = "busCode" | "platte" | "driver" | "sup";

interface SortItem {
  key: SortKey;
  list: string;
}

export default function ListP() {
  const { status } = useGlobalState();

  const { menuVisible, setMenuVisible } = useUserMenu();
  const [isOpenSort, setIsOpenSort] = useState(false);

  const { busList, setSortColumn, setSortDirection } = useBusList();

  const [sortIndex, setSortIndex] = useState(7);
  const [sortDirections, setSortDirections] = useState<
    Record<SortKey, "asc" | "desc">
  >({
    busCode: "asc",
    platte: "asc",
    driver: "asc",
    sup: "asc",
  });

  const sort: SortItem[] =
    status.setting?.lang === "en"
      ? [
          { key: "busCode", list: "Bus Code" },
          { key: "platte", list: "Platte#" },
          { key: "driver", list: "Driver" },
          { key: "sup", list: "Supportive" },
        ]
      : [
          { key: "busCode", list: "የአውቶቢስ ቁጥር" },
          { key: "platte", list: "ታርጋ#" },
          { key: "driver", list: "ሹፌር" },
          { key: "sup", list: "ድጋፍ ሰጪ" },
        ];

  const toggleDropdownSort = () => setIsOpenSort((v) => !v);

  const handleSortItem = (key: SortKey, index: number) => {
    const newDir = sortDirections[key] === "asc" ? "desc" : "asc";
    setSortColumn(
      key === "busCode"
        ? "bus_code"
        : key === "platte"
        ? "plate_number"
        : key === "driver"
        ? status.setting?.lang === "en"
          ? "driver_full_name_en"
          : "driver_full_name_amh"
        : status.setting?.lang === "en"
        ? "supportive_full_name_en"
        : "supportive_full_name_amh"
    );
    setSortDirection(newDir);
    setSortIndex(index);
    setSortDirections((prev) => ({ ...prev, [key]: newDir }));
  };

  return (
    <div className="px-4">
      <MenuToggleButton
        menuVisible={menuVisible}
        setMenuVisible={setMenuVisible}
      />
      <SideMenu menuVisible={menuVisible} count={11} />

      {/* top title */}
      <div
        className={`fixed top-0 left-0 w-full flex justify-center z-40 pt-27 pb-6 md:pb-4 ${
          status.setting?.theme === "light" ? "bg-white" : "bg-black"
        }`}
      >
        <p className="text-lg sm:text-2xl font-semibold">
          {status.setting?.lang === "en"
            ? "List Bus Information"
            : "የአውቶቢስ መረጃ ዝርዝር"}
        </p>
      </div>

      {/* Lists */}
      <div className="sm-li-3 sm-li-4 mt-20 md:mt-20 ">
        {/* Top menu bar */}
        <div
          className={`sticky s-top ff-top top-38 sm:top-40 md:top-30 ${
            status.setting?.theme === "light" ? "bg-white" : "bg-black "
          }`}
        >
          <div className="flex justify-center px-4">
            <div className="w-full md:w-[1140px] space-y-3 ">
              <div className="flex justify-between items-center w-full py-2">
                <SortDropdown
                  isOpenSort={isOpenSort}
                  toggleDropdownSort={toggleDropdownSort}
                  sort={sort}
                  sortIndex={sortIndex}
                  sortDirections={sortDirections}
                  handleSortItem={handleSortItem}
                  status={status}
                />

                <Link href="/components/scedule">
                  <div className="flex space-x-2 border border-gray-300 rounded-md px-1 cursor-pointer hover:bg-[#5376f6a0]">
                    <div className="flex justify-center items-center space-x-1 border-r-1 px-3 border-gray-300 rounded-md">
                      <span>
                        <Image
                          src={
                            status.setting?.theme === "light"
                              ? "/assets/icons/calender_two.svg"
                              : "/assets/icons/calender_two_white.svg"
                          }
                          alt="cal"
                          width={20}
                          height={20}
                        />
                      </span>
                      <p>
                        {status.setting?.lang === "en" ? "Schedule" : "መርሐግብር"}
                      </p>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
        {/* Header Row */}
        <div className="w-full">
          <div className="flex justify-center">
            <div className="px-4 pt-4 -mb-3 overflow-x-auto md:mr-1 ">
              <div
                className={`flex w-full space-x-1 sm:space-x-2  ${
                  status.setting?.theme === "light" ? "bg-white" : "bg-gray-600"
                } `}
              >
                <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[45px] md:w-[90px] text-[12px] sm:text-[16px] md:text-[16px]">
                  {status.setting?.lang === "en" ? "SN" : "ተ.ቁ"}
                </p>
                <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[72px] md:w-[144px] text-[12px] sm:text-[16px] md:text-[16px]">
                  {status.setting?.lang === "en" ? "Bus Code" : "የአውቶቢስ ቁጥር"}{" "}
                </p>
                <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[90px] sm:w-[120px] md:w-[180px] text-[11px] sm:text-[16px] md:text-[16px]">
                  {status.setting?.lang === "en" ? "Platte#" : "ታርጋ#"}{" "}
                </p>
                <p className="border border-gray-300 rounded-sm flex justify-between px-2 items-center w-[140px] sm:w-[200px] md:w-[250px] text-[12px] sm:text-[16px] md:text-[16px]">
                  <span>
                    <Image
                      src={
                        status.setting?.theme === "light"
                          ? "/assets/images/supportive.svg"
                          : "/assets/images/supportive_white.svg"
                      }
                      alt="seat"
                      width={16}
                      height={16}
                      className="w-[14px] sm:w-[16px]"
                    />
                  </span>
                  {status.setting?.lang === "en" ? " Driver" : "ሹፌር"}
                </p>
                <p className="border border-gray-300 rounded-sm flex justify-between px-2 items-center w-[140px] sm:w-[200px] md:w-[250px] text-[12px] sm:text-[16px] md:text-[16px]">
                  <span>
                    <Image
                      src={
                        status.setting?.theme === "light"
                          ? "/assets/icons/tiketer.svg"
                          : "/assets/icons/tiketer_white.svg"
                      }
                      alt="seat"
                      width={12}
                      height={12}
                      className="w-[14px] sm:w-[16px]"
                    />
                  </span>

                  {status.setting?.lang === "en"
                    ? "Supportive Staff"
                    : "ድጋፍ ሰጪ ባለሞያ"}
                </p>
                <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[90px] sm:w-[120px] md:w-[180px] text-[11px] sm:text-[16px] md:text-[16px]">
                  {status.setting?.lang === "en" ? "#Passanger" : "#ተጓዥ"}
                </p>
              </div>
            </div>
          </div>
        </div>
        <BusTable busList={busList} status={status} />
      </div>
    </div>
  );
}
