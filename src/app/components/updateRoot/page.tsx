// src/app/pages/passenger/UpdateT.tsx (or wherever your file lives)
"use client";
import React from "react";
import Image from "next/image";
import { useGlobalState } from "@/app/globalContext/GlobalState";

import useCitySelection from "./hooks/useCitySelection";
import useSorting from "./hooks/useSorting";
import useFiltering from "./hooks/useFiltering";
import useAssignmentForm from "./hooks/useAssignmentForm";
import useBusList from "./hooks/useBusList";

/* Keep these components as before (no changes) */
import useUserMenu from "@/app/components/commonHooks/menu/useUserMenu";
import MenuToggleButton from "@/app/components/commonHooks/menu/MenuToggleButton";
import SideMenu from "@/app/components/commonHooks/menu/SideMenu";
import TopBar from "./TopBar";
import ScheduleTableHeader from "./ScheduleTableHeader";
import ScheduleRow from "./ScheduleRow";
import FromSelector from "./ExpandedInfoBox/FromSelector";
import ExchangeButton from "./ExpandedInfoBox/ExchangeButton";
import ToSelector from "./ExpandedInfoBox/ToSelector";
import DateTimePriceSelector from "./ExpandedInfoBox/DateTimePriceSelector";
import SubmitSection from "./ExpandedInfoBox/SubmitSection";

export default function UpdateT() {
  const { status } = useGlobalState();

  // user menu hook
  const { menuVisible, setMenuVisible } = useUserMenu();

  // city selection hook (many states + refs)
  const cityHook = useCitySelection();
  const {
    // destructure only what UpdateT used directly
    fromRef,
    toRef,
    isOpen,
    selectedCity,
    selectedCityAmh,
    allClick,
    fav,
    search,
    exchange,
    exHover,
    cityList,
    favoriteCities,
    searchedDepartureCities,
    handelFromFocus,
    handelCityInpu,
    handelAll,
    handelFav,
    handelSearch,
    handelCity,
    toggleFavorite,
    setSelectedCity,
    setSelectedCityAmh,
    isOpenTwo,
    selectedCityTwo,
    selectedCityTwoAmh,
    allClickTwo,
    favTwo,
    searchTwo,
    favoriteCitiesTwo,
    searchedDestinationCities,
    handelToFocus,
    handelCityInpuTwo,
    handelAllTwo,
    handelFavTwo,
    handelSearchTwo,
    handelCityTwo,
    toggleFavoriteTwo,
    setSelectedCityTwo,
    setSelectedCityTwoAmh,
    handelExClick,
    handelExHover,
    // etc.
  } = cityHook as any;

  // assignment form hook (handles submit, newPrice, time/date)
  const assignmentForm = useAssignmentForm();
  const {
    formattedDate,
    newFormattedDate,
    cityDropdownOpenIndex,
    setCityDropdownOpenIndex,
    selectedCities,
    setSelectedCities,
    newPrice,
    setRootId,
    currentDate,
    setCurrentDate,
    currentTime,
    setCurrentTime,
    searchedDepartureCities: searchedDepartureCitiesForm,
    searchedDestinationCities: searchedDestinationCitiesForm,
    handelSubmit,
    handelNewPrice,
  } = assignmentForm as any;

  // filtering hook (keeps filterStart/filterEnd etc)
  const filtering = useFiltering();
  const {
    filterCitySource,
    filterCityDestination,
    filterStart,
    filterEnd,
    handelFilterStart,
    handelFilterEnd,
  } = filtering;

  const busListHook = useBusList({
    sortColumn: "bus_code",
    sortDirection: "asc",
    filterStart: formattedDate,
    filterEnd: newFormattedDate,
    filterCitySource: "",
    filterCityDestination: "",
  });

  const { busList, setBusList, fetchData } = busListHook;

  // sorting hook takes fetchData as dependency
  const sorting = useSorting(fetchData);
  const {
    sort,
    sortColumn,
    sortIndex,
    sortDirection,
    sortDirections,
    handleSortClick,
  } = sorting as any;

  React.useEffect(() => {
    fetchData(
      sortColumn,
      sortDirection,
      filterStart || formattedDate,
      filterEnd || newFormattedDate,
      filterCitySource,
      filterCityDestination
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    sortColumn,
    sortDirection,
    filterStart,
    filterEnd,
    filterCitySource,
    filterCityDestination,
  ]);

  // UI-level toggles and states that were in original UpdateT
  const [isOpenSort, setIsOpenSort] = React.useState(false);
  const [isPencil, setIsPencil] = React.useState<any>(null);

  const [isOpenFilter, setIsOpenFilter] = React.useState(false);
  const [isCross, setIsCross] = React.useState(false);
  const [isVisibleInfo, setIsVisibleInfo] = React.useState<any>(null);

  const toggleDropdownSort = () => setIsOpenSort(!isOpenSort);
  const toggleDropdownFilter = () => setIsOpenFilter(!isOpenFilter);

  const handelPencil = (index: any) => setIsPencil(index);
  const handleCross = () => setIsCross(!isCross);
  const handleVisibility = (index: any) => {
    setIsVisibleInfo(index === isVisibleInfo ? null : index);
  };

  function convertTo24Hour(timeStr: any) {
    if (!timeStr) return null;
    const [time, modifier] = timeStr.split(" ");
    let [hours, minutes] = time.split(":").map(Number);

    if (modifier === "PM" && hours < 12) hours += 12;
    if (modifier === "AM" && hours === 12) hours = 0;

    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:00`;
  }

  const handleBusStatusChange = async (row: any, statusParam: any) => {
    try {
      const response = await fetch("/api/assignBusStatus", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          busCode: row.bus_code,
          sourceCity: row.source_city,
          destinationCity: row.destination_city,
          date: row.date_assign,
          time: convertTo24Hour(row.time_assign),
          busStatus: statusParam,
        }),
      });

      const data = await response.json();

      if (data.success) {
        alert(data.message);
        setBusList((prev: any[]) =>
          prev.map((item) =>
            item.bus_id === row.bus_id
              ? { ...item, current_status: statusParam }
              : item
          )
        );
      } else {
        alert(`Error: ${data.message}`);
      }
    } catch (error: any) {
      console.error("Bus status API error:", error);
      alert(`Error: ${error.message}`);
    }
  };

  const handleRemove = async (row: any) => {
    try {
      if (
        !row.bus_code ||
        !row.source_city ||
        !row.destination_city ||
        !row.date_assign ||
        !row.time_assign
      ) {
        alert("Missing required parameters to remove this bus assignment.");
        return;
      }

      const response = await fetch("/api/deleteBusAssignment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          busCode: row.bus_code,
          sourceCity: row.source_city,
          destinationCity: row.destination_city,
          date: row.date_assign,
          time: convertTo24Hour(row.time_assign),
        }),
      });

      const data = await response.json();

      if (data.success) {
        setBusList((prev: any[]) =>
          prev.filter((item) => item.assign_bus_id !== row.assign_bus_id)
        );
        alert(data.message);
      } else {
        alert(data.message || "Failed to remove bus assignment.");
      }
    } catch (error) {
      console.error("Error removing bus assignment:", error);
      alert("An error occurred while removing the bus assignment.");
    }
  };

  // filtering helpers used by TopBar
  const norm = (s?: string) => (s ?? "").normalize("NFKC").toLowerCase();

  const matchesCity = (cityItem: any, q: string) => {
    const query = norm(q);
    return (
      norm(cityItem.option).includes(query) ||
      norm(cityItem.optionAmh).includes(query)
    );
  };

  const getCityName = (cityItem: any, lang: string) => {
    return lang === "en" ? cityItem.option ?? "" : cityItem.optionAmh ?? "";
  };

  // handleCitySelect used by TopBar
  const [cityDropdownOpenIndexState, setCityDropdownOpenIndexState] =
    React.useState<number | null>(null);
  React.useEffect(() => {
    // keep in sync with hook-provided cityDropdownOpenIndex if needed
    setCityDropdownOpenIndexState(cityDropdownOpenIndex);
  }, [cityDropdownOpenIndex]);

  const handleCitySelect = (index: number, value: string) => {
    const citiesArray = Object.values(selectedCities);

    if (
      value !== "" &&
      citiesArray.some((city, i) => city === value && i !== index)
    ) {
      alert("This city is already selected!");
      return;
    }

    setSelectedCities((prev: any) => ({
      ...prev,
      [index]: value,
    }));

    if (value !== "") setCityDropdownOpenIndex(null);
  };

  // handleSortClick wraps sorting hook
  const handleSortClickWrapper = (sortItem: any, index: number) => {
    handleSortClick(sortItem, index);
  };

  // applyFilter (keeps original logic)
  const applyFilter = () => {
    const sourceCity = selectedCities[0] || "";
    const destinationCity = selectedCities[1] || "";

    if (!sourceCity && !destinationCity && !filterStart && !filterEnd) {
      alert("Please provide at least one filter value.");
      return;
    }

    fetchData(
      sortColumn,
      sortDirection,
      filterStart || formattedDate,
      filterEnd || newFormattedDate,
      sourceCity,
      destinationCity
    );

    setIsOpenFilter(false);
  };

  return (
    <div className="p-4">
      <MenuToggleButton
        menuVisible={menuVisible}
        setMenuVisible={setMenuVisible}
      />
      <SideMenu menuVisible={menuVisible} count={10} />

      {/**top title */}
      <div
        className={`fixed top-0 left-0 w-full flex justify-center z-40 pt-27 pb-6 lg:pb-4 ${
          status.setting?.theme === "light" ? "bg-white" : "bg-black"
        }`}
      >
        <p className="text-lg sm:text-2xl font-semibold">
          {" "}
          {status.setting?.lang === "en"
            ? "Update Bus Root"
            : "የአውቶቢስ መስመር መለወጥ"}
        </p>
      </div>

      <div className="md:mt-12 lg:mt-10">
        <div
          className={`sticky s-top ff-top top-40 sm:top-40 md:top-30  z-30  ${
            status.setting?.theme === "light" ? "bg-gray-50" : "bg-gray-900"
          }`}
        >
          <div className="md:mt-12 lg:mt-10">
            <div
              className={`sticky s-top ff-top top-40 sm:top-40 md:top-30  z-30  ${
                status.setting?.theme === "light" ? "bg-gray-50" : "bg-gray-900"
              }`}
            >
              <div>
                <div
                  className={`sticky top-20 lg:top-17 ${
                    status.setting?.theme === "light"
                      ? "bg-gray-50"
                      : "bg-gray-900"
                  }`}
                >
                  {/* Top menu bar */}
                  <TopBar
                    status={status}
                    sort={sort}
                    handleSortClick={handleSortClickWrapper}
                    sortIndex={sortIndex}
                    sortDirections={sortDirections}
                    isOpenSort={isOpenSort}
                    toggleDropdownSort={toggleDropdownSort}
                    filter={[
                      status.setting?.lang === "en"
                        ? { option: "Source City" }
                        : { option: "መነሻ ከተማ" },
                      status.setting?.lang === "en"
                        ? { option: "Destination City" }
                        : { option: "መዳረሻ ከተማ" },
                    ]}
                    selectedCities={selectedCities}
                    handleCitySelect={handleCitySelect}
                    cityDropdownOpenIndex={cityDropdownOpenIndex}
                    setCityDropdownOpenIndex={setCityDropdownOpenIndex}
                    cityList={cityList}
                    matchesCity={matchesCity}
                    getCityName={getCityName}
                    applyFilter={applyFilter}
                    filterStart={filterStart}
                    handelFilterStart={handelFilterStart}
                    filterEnd={filterEnd}
                    handelFilterEnd={handelFilterEnd}
                    isOpenFilter={isOpenFilter}
                    toggleDropdownFilter={toggleDropdownFilter}
                  />
                </div>

                {/* Table Header */}
                <ScheduleTableHeader status={status} />
              </div>
            </div>

            {/* list */}
            <div className="w-full up-li-top up-li-top-mid  mt-18 sm:mt-0">
              <div className="flex justify-center">
                <div className="py-2 space-y-2 overflow-x-auto">
                  <div
                    className={`w-full md:h-[360px] overflow-y-auto  ${
                      status.setting?.theme === "light"
                        ? "bg-white"
                        : "bg-black"
                    }`}
                  >
                    {/**for no list available */}
                    {busList.length === 0 && (
                      <div className="pt-6">
                        {" "}
                        {status.setting?.lang === "en"
                          ? "No data available."
                          : "ምንም መረጃ የለም።"}
                      </div>
                    )}
                    {/**list */}
                    {busList.map((row: any, index: number) => (
                      <div key={index} className="relative pb-1 text-black">
                        {/* Row */}
                        <ScheduleRow
                          key={index}
                          row={row}
                          index={index}
                          status={status}
                          isPencil={isPencil}
                          handleVisibility={handleVisibility}
                          handelPencil={handelPencil}
                          handleRemove={handleRemove}
                          handleBusStatusChange={handleBusStatusChange}
                        />

                        {/* Expanded Info Box */}
                        {isVisibleInfo === index && (
                          <div
                            className={`absolute left-0 top-full mt-1 border border-gray-300 rounded-md shadow-md p-2
      ${
        status.setting?.theme === "light"
          ? "bg-gray-50 text-black"
          : "bg-gray-600 text-white"
      }
      z-20`}
                          >
                            {/* Close Button */}
                            <div className="flex justify-end">
                              <Image
                                onClick={() => setIsVisibleInfo(null)}
                                onMouseEnter={handleCross}
                                onMouseLeave={handleCross}
                                className="cursor-pointer"
                                src={
                                  isCross
                                    ? "/assets/icons/cross_close_hover.svg"
                                    : "/assets/icons/cross_close.svg"
                                }
                                alt="close"
                                width={12}
                                height={12}
                              />
                            </div>

                            {/* Bus Code */}
                            <p className="mb-2">
                              {status.setting?.lang === "en"
                                ? "Bus Code"
                                : "የአውቶቢስ ቁጥር"}{" "}
                              <span className="font-bold">{row.bus_code}</span>
                            </p>

                            {/* FROM + TO */}
                            <div className="sm:flex space-x-4">
                              {/* From Selector Reusable Component */}
                              <FromSelector
                                status={status}
                                row={row}
                                fromRef={fromRef}
                                isOpen={isOpen}
                                selectedCity={selectedCity}
                                selectedCityAmh={selectedCityAmh}
                                allClick={allClick}
                                fav={fav}
                                search={search}
                                cityList={cityList}
                                favoriteCities={favoriteCities}
                                searchedDepartureCities={
                                  searchedDepartureCities
                                }
                                handelFromFocus={handelFromFocus}
                                handelCityInpu={handelCityInpu}
                                handelAll={handelAll}
                                handelFav={handelFav}
                                handelSearch={handelSearch}
                                handelCity={handelCity}
                                toggleFavorite={toggleFavorite}
                                setSelectedCity={setSelectedCity}
                                setSelectedCityAmh={setSelectedCityAmh}
                              />

                              {/* Exchange Button (unchanged) */}
                              <ExchangeButton
                                exchange={exchange}
                                exHover={exHover}
                                handelExClick={handelExClick}
                                handelExHover={handelExHover}
                                theme={status.setting?.theme || "light"}
                              />

                              {/* To Selector Reusable Component */}
                              <ToSelector
                                status={status}
                                row={row}
                                toRef={toRef}
                                isOpenTwo={isOpenTwo}
                                selectedCityTwo={selectedCityTwo}
                                selectedCityTwoAmh={selectedCityTwoAmh}
                                allClickTwo={allClickTwo}
                                favTwo={favTwo}
                                searchTwo={searchTwo}
                                cityList={cityList}
                                favoriteCitiesTwo={favoriteCitiesTwo}
                                searchedDestinationCities={
                                  searchedDestinationCities
                                }
                                handelToFocus={handelToFocus}
                                handelCityInpuTwo={handelCityInpuTwo}
                                handelAllTwo={handelAllTwo}
                                handelFavTwo={handelFavTwo}
                                handelSearchTwo={handelSearchTwo}
                                handelCityTwo={handelCityTwo}
                                toggleFavoriteTwo={toggleFavoriteTwo}
                                setSelectedCityTwo={setSelectedCityTwo}
                                setSelectedCityTwoAmh={setSelectedCityTwoAmh}
                              />
                            </div>

                            <DateTimePriceSelector
                              status={status}
                              row={row}
                              currentDate={currentDate}
                              setCurrentDate={setCurrentDate}
                              currentTime={currentTime}
                              setCurrentTime={setCurrentTime}
                              newPrice={newPrice}
                              handelNewPrice={handelNewPrice}
                            />

                            <SubmitSection
                              row={row}
                              status={status}
                              handelSubmit={() =>
                                handelSubmit({
                                  selectedCityValue: selectedCity,
                                  selectedCityAmhValue: selectedCityAmh,
                                  selectedCityTwoValue: selectedCityTwo,
                                  selectedCityTwoAmhValue: selectedCityTwoAmh,
                                })
                              }
                              setRootId={setRootId}
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
