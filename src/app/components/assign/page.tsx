"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { useGlobalState } from "@/app/globalContext/GlobalState";
import stayles from "./assign.module.css";

import MenuToggleButton from "@/app/components/commonHooks/menu/MenuToggleButton";
import SideMenu from "@/app/components/commonHooks/menu/SideMenu";

import { CityInput } from "./city/CityInput";
import { ExchangeButton } from "./exchange/ExchangeButton";
import DateTimeSelector from "./DateTime/DateTimeSelector";
import { useAllStatesMethod } from "./hooks/useAllStatesMethod";

/**departure , destination, bus code, driver and supportive */
function AssignP() {
  const { status } = useGlobalState();
  const lang = status.setting?.lang || "en"; // get current language
  const {
    menuVisible,
    setMenuVisible,
    isOpen,
    selectedCity,
    setSelectedCity,
    selectedCityTwo,
    setSelectedCityTwo,
    selectedCityAmh,
    setSelectedCityAmh,
    selectedCityTwoAmh,
    setSelectedCityTwoAmh,
    allClick,
    fav,
    search,
    exchange,
    exHover,
    isOpenTwo,
    searchTwo,
    allClickTwo,
    favTwo,
    isOpenBusCode,
    selectedBusCode,
    setSelectedBusCode,
    selectedBusID,
    isOpenDriver,
    selectedDriver,
    setSelectedDriver,
    selectedDriverID,
    isOpenSupportive,
    selectedSupportive,
    setSelectedSupportive,
    selectedSupportiveID,
    cityList,
    driverList,
    supportiveStafList,
    busCodeList,
    searchedDepartureCities,
    searchedDestinationCities,
    handelSubmit,
    handelCityInpu,
    handelAll,
    handelFav,
    handelSearch,
    handelCity,
    handelCityTwo,
    favoriteCities,
    toggleFavorite,
    handelExHover,
    handelCityInpuTwo,
    handelStarTwo,
    handelAllTwo,
    handelFavTwo,
    handelSearchTwo,
    favoriteCitiesTwo,
    toggleFavoriteTwo,
    toggleDropdownBusCode,
    handleBusSelect,
    toggleDropdownDriver,
    handleDriverSelect,
    toggleDropdownSupportive,
    handleSupportiveSelect,
    handelFromFocus,
    handelToFocus,
    handleExchange,
    toRef,
    fromRef,
  } = useAllStatesMethod(status, lang);

  return (
    <div className="p-4">
      {/* Menu button */}
      <MenuToggleButton
        menuVisible={menuVisible}
        setMenuVisible={setMenuVisible}
      />

      {/* Side menu */}
      <SideMenu menuVisible={menuVisible} count={7} />

      <div
        className={`fixed top-16 pt-9  left-0 w-full flex justify-center z-40  pb-6 ${
          status.setting?.theme === "light" ? "bg-white" : "bg-black"
        }`}
      >
        <p className="text-lg sm:text-2xl font-semibold">
          {" "}
          {status.setting?.lang === "en"
            ? "Assigne Bus Root"
            : "የአውቶቢስ መስመር ይመድቡ"}
        </p>
      </div>

      <div
        className={`sm-as-1 sm-as-2 mt-15 sm:mt-13 px-4  p-2  fixed top-22 lg:flex space-x-4 ${
          status.setting?.theme === "light" ? "bg-gray-100" : "bg-gray-900"
        } w-[95%] sm:w-[97%]`}
      >
        {/**From, To */}
        <div className="sm:flex space-x-4 pt-2">
          {/* From */}
          <div ref={fromRef}>
            <CityInput
              labelEn="From"
              labelAm="ከ"
              placeholderEn="Departure"
              placeholderAm="መነሻ"
              iconLight="/assets/icons/bus_from.svg"
              iconDark="/assets/icons/bus_from_white.svg"
              value={selectedCity}
              valueAmh={selectedCityAmh}
              isOpen={isOpen}
              theme={status.setting?.theme}
              onFocus={handelFromFocus}
              onMouseLeave={()=>{handelCityInpu}}
              onChange={(val) => {
                if (status.setting?.lang === "en") setSelectedCity(val);
                else setSelectedCityAmh(val);
              }}
              cityList={cityList}
              favoriteCities={favoriteCities}
              searchedCities={searchedDepartureCities}
              allClick={allClick}
              fav={fav}
              search={search}
              toggleFavorite={toggleFavorite}
              handelCity={handelCity}
              handelAll={handelAll}
              handelFav={handelFav}
              handelSearch={handelSearch}
            />
          </div>

          {/* Exchange Button */}
          <ExchangeButton
            exHover={exHover}
            exchange={exchange}
            theme={status.setting?.theme}
            handelExClick={handleExchange} // <-- swap happens here
            handelExHover={handelExHover}
          />

          {/* To */}
          <div ref={toRef}>
            <CityInput
              labelEn="To"
              labelAm="እስከ"
              placeholderEn="Destination"
              placeholderAm="መዳረሻ"
              iconLight="/assets/icons/bus.svg"
              iconDark="/assets/icons/bus_white.svg"
              value={selectedCityTwo}
              valueAmh={selectedCityTwoAmh}
              isOpen={isOpenTwo}
              theme={status.setting?.theme}
              onFocus={handelToFocus}
              onMouseLeave={()=>{handelCityInpuTwo}}
              onChange={(val) => {
                if (status.setting?.lang === "en") setSelectedCityTwo(val);
                else setSelectedCityTwoAmh(val);
              }}
              cityList={cityList}
              favoriteCities={favoriteCitiesTwo}
              searchedCities={searchedDestinationCities}
              allClick={allClickTwo}
              fav={favTwo}
              search={searchTwo}
              toggleFavorite={toggleFavoriteTwo}
              handelCity={handelCityTwo}
              handelAll={handelAllTwo}
              handelFav={handelFavTwo}
              handelSearch={handelSearchTwo}
            />
          </div>
        </div>

        <div className="flex items-center  mt-2 sm:mt-1 space-x-1 sm:space-x-2 ">
          {/**Bus code */}
          <div>
            <p className="text-[12px]">
              {" "}
              {status.setting?.lang === "en" ? "Bus Code" : "የአውቶቢስ ቁጥር"}
            </p>
            <div className="flex space-x-4 justify-between">
              <div>
                {/* Bus Code Selector */}
                <div
                  className={`flex justify-between items-center border border-gray-400 px-2 pr-3 rounded-md ${
                    stayles.med
                  } ${
                    stayles.small
                  } sm-mt-width-xs sm-mt-width w-[140px] sm:w-[200px]  ${
                    status.setting?.theme === "light"
                      ? "bg-white"
                      : "bg-gray-900"
                  } text-[14px] sm:text-[16px]`}
                >
                  <p className="">
                    {selectedBusCode
                      ? selectedBusCode
                      : status.setting?.lang === "en"
                      ? "Bus Code"
                      : "የአውቶቢስ ቁጥር"}
                  </p>
                  <Image
                    onClick={toggleDropdownBusCode}
                    className={`transition-transform duration-200 ${
                      isOpenBusCode ? "rotate-270" : "rotate-90"
                    } cursor-pointer`}
                    src="/assets/icons/arrow_right.png"
                    width={8}
                    height={8}
                    alt="arrow"
                  />
                </div>

                {/* Dropdown */}
                {isOpenBusCode && (
                  <div
                    className={`absolute z-30 w-[140px] h-[150px] overflow-y-auto ${
                      stayles.med
                    } ${
                      stayles.small
                    } sm-mt-width-xs sm-mt-width  sm:w-[200px] p-2 mt-2 border border-gray-400 rounded-md ${
                      status.setting?.theme === "light"
                        ? "bg-gray-50"
                        : "bg-gray-600"
                    } shadow-md`}
                  >
                    {busCodeList.map((busItem, index) => (
                      <div
                        key={index}
                        onClick={() =>
                          handleBusSelect(Number(busItem.value), busItem.label)
                        } // bus_id
                        className={`flex justify-between p-2 hover:border-l-4 hover:border-[#5376f6]  ${
                          status.setting?.theme === "light"
                            ? "hover:bg-[#f0f4ff]"
                            : "hover:bg-[#9cb1fa]"
                        } cursor-pointer`}
                      >
                        <p className="text-[14px]">{busItem.label}</p>{" "}
                        {/* show bus_code */}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/**driver */}
          <div>
            <p className="text-[12px]">
              {status.setting?.lang === "en" ? "Driver" : "ሹፌር"}
            </p>
            <div className="flex space-x-4 justify-between">
              <div>
                {/* Bus Code Selector */}
                <div
                  className={`flex justify-between items-center border border-gray-400 px-2 pr-3 rounded-md ${
                    stayles.med
                  } ${
                    stayles.small
                  } sm-mt-width-xs sm-mt-width w-[140px] sm:w-[200px]  ${
                    status.setting?.theme === "light"
                      ? "bg-white"
                      : "bg-gray-900"
                  } text-[14px] sm:text-[16px] `}
                >
                  <p className="">
                    {selectedDriver
                      ? selectedDriver
                      : status.setting?.lang === "en"
                      ? "Driver"
                      : "ሹፌር"}
                  </p>
                  <Image
                    onClick={toggleDropdownDriver}
                    className={`transition-transform duration-200 ${
                      isOpenDriver ? "rotate-270" : "rotate-90"
                    } cursor-pointer`}
                    src="/assets/icons/arrow_right.png"
                    width={8}
                    height={8}
                    alt="arrow"
                  />
                </div>

                {/* Dropdown */}
                {isOpenDriver && (
                  <div
                    className={`absolute z-40 w-[140px] sm:w-[200px]  h-[150px] sm-mt-width-xs sm-mt-width text-[14px] ${
                      stayles.med
                    } ${
                      stayles.small
                    } sm:text-[16px] overflow-auto p-2 mt-2 border border-gray-400 rounded-md ${
                      status.setting?.theme === "light"
                        ? "bg-gray-50"
                        : "bg-gray-600"
                    } shadow-md`}
                  >
                    {driverList.map((driverItem, index) => (
                      <div
                        key={index}
                        onClick={() =>
                          handleDriverSelect(Number(driverItem.value) , driverItem.label)
                        }
                        className={`flex justify-between p-2 hover:border-l-4 hover:border-[#5376f6]  ${
                          status.setting?.theme === "light"
                            ? "hover:bg-[#f0f4ff]"
                            : "hover:bg-[#9cb1fa]"
                        } cursor-pointer`}
                      >
                        <p className="text-[14px]">{driverItem.label}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/**supportive staff */}
          <div>
            <p className="text-[12px]">
              {status.setting?.lang === "en" ? "Supportive" : "ድጋፍ ሰጪ"}
            </p>
            <div className="flex space-x-4 justify-between">
              <div>
                {/* Bus Code Selector */}
                <div
                  className={`flex justify-between items-center border border-gray-400 px-2 pr-3 rounded-md ${
                    stayles.med
                  } ${
                    stayles.small
                  } sm-mt-width-xs sm-mt-width w-[140px] sm:w-[200px]  ${
                    status.setting?.theme === "light"
                      ? "bg-white"
                      : "bg-gray-900"
                  } text-[14px] sm:text-[16px]`}
                >
                  <p className="">
                    {selectedSupportive
                      ? selectedSupportive
                      : status.setting?.lang === "en"
                      ? "Supportive"
                      : "ድጋፍ ሰጪ"}
                  </p>
                  <Image
                    onClick={toggleDropdownSupportive}
                    className={`transition-transform duration-200 ${
                      isOpenSupportive ? "rotate-270" : "rotate-90"
                    } cursor-pointer`}
                    src="/assets/icons/arrow_right.png"
                    width={8}
                    height={8}
                    alt="arrow"
                  />
                </div>

                {/* Dropdown */}
                {isOpenSupportive && (
                  <div
                    className={`absolute z-40 ${stayles.med} ${
                      stayles.small
                    } sm-mt-width-xs sm-mt-width w-[140px] sm:w-[200px] h-[150px] text-[14px] sm:text-[16px] overflow-auto p-2 mt-2 border border-gray-400 rounded-md ${
                      status.setting?.theme === "light"
                        ? "bg-white "
                        : "bg-gray-600"
                    } shadow-md`}
                  >
                    {supportiveStafList.map((supItem, index) => (
                      <div
                        key={index}
                        onClick={() =>
                          handleSupportiveSelect(supItem.value, supItem.label)
                        }
                        className={`flex justify-between p-2 hover:border-l-4 hover:border-[#5376f6]  ${
                          status.setting?.theme === "light"
                            ? "hover:bg-[#f0f4ff]"
                            : "hover:bg-[#9cb1fa]"
                        } cursor-pointer`}
                      >
                        <p className="text-[14px]">{supItem.label}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/**Year, month date */}
      <div className="sm-as-date-xsss sm-as-date-xss sm-as-date-xs sm-as-date-s sm-as-date mt-45 sm:mt-35 md:mt-35 lg:mt-24 z-22 py-4">
        <DateTimeSelector
          onSubmit={handelSubmit}
          cityOne={selectedCity}
          cityTwo={selectedCityTwo}
          cityOneAmh={selectedCityAmh}
          cityTwoAmh={selectedCityTwoAmh}
          busCode={selectedBusID}
          driver={selectedDriverID}
          suportive={selectedSupportiveID}
          setCityOne={setSelectedCity}
          setCityTwo={setSelectedCityTwo}
          setBusCode={setSelectedBusCode}
          setDriver={setSelectedDriver}
          setSuportive={setSelectedSupportive}
        />
      </div>
    </div>
  );
}

export default function Assign() {
  return (
    <>
      <AssignP />
    </>
  );
}
