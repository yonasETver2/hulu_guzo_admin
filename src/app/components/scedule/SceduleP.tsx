// File: components/Schedule/SceduleP.tsx
"use client";
import React from "react";
import useScheduleData from "./hooks/useScheduleData";
import TopBar from "./TopBar";
import SortDropdown from "./SortDropdown";
import FilterDropdown from "./FilterDropdown";
import YearMonthPicker from "./YearMonthPicker";
import ScheduleTable from "./ScheduleTable";

export default function SceduleP() {
  
  const data = useScheduleData();

  return (
    <div>
      <div
        className={`sticky top-15  ${
          data.status.setting?.theme === "light" ? "bg-white" : "bg-gray-900"
        }`}
      >
        <div className="flex flex-col md:flex-row justify-between p-4 space-y-2 md:space-y-0 md:space-x-4">
          <TopBar
            status={data.status}
            scheduleList={data.scheduleList}
            exportToExcel={data.exportToExcel}
            handelExcel={data.handelExcel}
            isExcel={data.isExcel}
            handelExcelTwo={data.handelExcelTwo}
            isExcelTwo={data.isExcelTwo}
          />

          <div className="flex items-center space-x-2">
            <SortDropdown
              status={data.status}
              isOpenSort={data.isOpenSort}
              toggleDropdownSort={data.toggleDropdownSort}
              sort={data.sort}
              handleSortClick={data.handleSortClick}
              sortIndex={data.sortIndex}
              sortDirections={data.sortDirections}
            />

            <div className="flex space-x-4 justify-between">
              <div>
                <FilterDropdown
                  status={data.status}
                  isOpenFilter={data.isOpenFilter}
                  toggleDropdownFilter={data.toggleDropdownFilter}
                  filter={data.filter}
                  selectedCities={data.selectedCities}
                  cityDropdownOpenIndex={data.cityDropdownOpenIndex}
                  setCityDropdownOpenIndex={(v: any) => {
                    /* noop prop to keep API */
                  }}
                  handleCitySelect={data.handleCitySelect}
                  cityList={data.cityList}
                  matchesCity={data.matchesCity}
                  getCityName={data.getCityName}
                  applyFilter={data.applyFilter}
                />
              </div>
            </div>
          </div>
        </div>

        <YearMonthPicker
          status={data.status}
          months={data.months}
          handleMonthClick={data.handleMonthClick}
          selectedMonths={data.selectedMonths}
          yearOptions={data.yearOptions}
          selectedOption={data.selectedOption}
          handleChange={data.handleChange}
          customStyles={data.customStyles}
          handelFilterStart={data.handelFilterStart}
          filterStart={data.filterStart}
          handelFilterEnd={data.handelFilterEnd}
          filterEnd={data.filterEnd}
          applyFilter={data.applyFilter}
        />
      </div>

      <ScheduleTable
        status={data.status}
        scheduleList={data.scheduleList}
        handelExcelTwo={data.handelExcelTwo}
        isExcelTwo={data.isExcelTwo}
      />
    </div>
  );
}
