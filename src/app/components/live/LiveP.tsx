"use client";
import React, { useEffect, useState } from "react";
import useUserMenu from "@/app/components/commonHooks/menu/useUserMenu";
import MenuToggleButton from "@/app/components/commonHooks/menu/MenuToggleButton";
import SideMenu from "@/app/components/commonHooks/menu/SideMenu";
import { useGlobalState } from "@/app/globalContext/GlobalState";
import SortDropdown from "./SortDropdown";
import LiveTableHeader from "./LiveTableHeader";
import LiveTableRow from "./LiveTableRow";

export default function LiveP() {
  const { status } = useGlobalState();
  const { menuVisible, setMenuVisible } = useUserMenu();

  const [isOpenSort, setIsOpenSort] = useState(false);
  const [isInfo, setIsInfo] = useState<number | null>(null);
  const [liveData, setLiveData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [sortConfig, setSortConfig] = useState({
    column: "BusCode",
    direction: "asc",
  });

  const handelInfo = (index: number | null) => setIsInfo(index);
  const toggleDropdownSort = () => setIsOpenSort(!isOpenSort);

  const handleSort = async (column: string) => {
    setSortConfig((prev) => ({
      column,
      direction:
        prev.column === column && prev.direction === "asc" ? "desc" : "asc",
    }));
    toggleDropdownSort();
    try {
      setLoading(true);
      const res = await fetch("/api/getReservedSeatsByProvider", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sortColumn: column,
          sortDirection:
            sortConfig.column === column && sortConfig.direction === "asc"
              ? "desc"
              : "asc",
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || "Failed to load data");
      setLiveData(data.data || []);
    } catch (err: any) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    async function fetchLiveData() {
      try {
        setLoading(true);
        const res = await fetch("/api/getReservedSeatsByProvider", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
        });
        const data = await res.json();
        if (!data.success)
          throw new Error(data.message || "Failed to load data");
        setLiveData(data.data || []);
      } catch (err: any) {
        console.error("Fetch Error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchLiveData();
    const interval = setInterval(fetchLiveData, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="px-4">
      <MenuToggleButton
        menuVisible={menuVisible}
        setMenuVisible={setMenuVisible}
      />
      <SideMenu menuVisible={menuVisible} count={13} />

      <div
        className={`fixed top-0 left-0 w-full flex justify-center z-40 pt-27 pb-6 md-li-ex lg:pb-4 ${
          status.setting?.theme === "light" ? "bg-white" : "bg-black"
        }`}
      >
        <p className="text-lg sm:text-2xl font-semibold">
          {status.setting?.lang === "en"
            ? "Watch Live Data"
            : "የቀጥታ መረጃዎችን ይመልከቱ"}
        </p>
      </div>

      <div className="mt-20 sm:mt-22 md:mt-11 lg:mt-12">
        <div
          className={`sticky ss-top ff-top top-40 md:top-40 lg:top-40 ${
            status.setting?.theme === "light" ? "bg-white" : "bg-black"
          }`}
        >
          <div className="flex justify-center px-4 ">
            <div className="w-full md:w-[1140px] space-y-3">
              <div className="flex justify-end items-center w-full">
                <SortDropdown
                  isOpenSort={isOpenSort}
                  toggleDropdownSort={toggleDropdownSort}
                  handleSort={handleSort}
                  sortConfig={sortConfig}
                />
              </div>
            </div>
          </div>
          <div className="w-full">
            <div className="flex justify-center">
              <div className="px-4 pt-4 -mb-3 overflow-x-auto">
                <LiveTableHeader />
              </div>
            </div>
          </div>
        </div>

        <div className="w-full sm:mt-1 md:mt-10">
          <div className="flex justify-center">
            <div className="p-4 space-y-2 overflow-x-auto">
              <div
                className={`scrollable-hiden w-full md:h-[420px] overflow-y-auto `}
              >
                {loading ? (
                  <p
                    className={`text-center py-4 px-4 ${
                      status.setting?.theme === "light"
                        ? "bg-gray-50"
                        : "bg-gray-800"
                    }`}
                  >
                    {status.setting?.lang === "en"
                      ? "Loading live data..."
                      : "የቀጥታ መረጃ በመጫን ላይ..."}
                  </p>
                ) : error ? (
                  <p className="text-center py-4 text-red-500">
                    Error: {error}
                  </p>
                ) : liveData.length === 0 ? (
                  <p className="text-center py-4 text-gray-600">
                    No reserved seats found.{" "}
                    {status.setting?.lang === "en"
                      ? "No reserved seats found."
                      : "የተያዘ ወንበር አልተግኘም።"}
                  </p>
                ) : (
                  liveData.map((item, index) => (
                    <LiveTableRow
                      key={index}
                      item={item}
                      index={index}
                      isInfo={isInfo}
                      handelInfo={handelInfo}
                    />
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
