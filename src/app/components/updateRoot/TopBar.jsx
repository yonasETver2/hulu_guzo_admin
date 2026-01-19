import SortDropdown from "./SortDropdown";
import FilterDropdown from "./FilterDropdown";

const TopBar = ({ status, sort, handleSortClick, sortIndex, sortDirections, isOpenSort, toggleDropdownSort, filter, selectedCities, handleCitySelect, cityDropdownOpenIndex, setCityDropdownOpenIndex, cityList, matchesCity, getCityName, applyFilter, filterStart, handelFilterStart, filterEnd, handelFilterEnd, isOpenFilter, toggleDropdownFilter }) => {
  const themeBg = status.setting?.theme === "light" ? "bg-gray-50" : "bg-gray-900";

  return (
    <div className={`sticky top-20 lg:top-17 ${themeBg}`}>
      <div className="flex justify-center">
        <div className="w-full md:w-[940px] space-y-3">
          <div className="flex justify-between items-center w-full"></div>
          <div className="flex justify-end py-4 space-x-4">
            <SortDropdown
              status={status}
              sort={sort}
              handleSortClick={handleSortClick}
              sortIndex={sortIndex}
              sortDirections={sortDirections}
              isOpenSort={isOpenSort}
              toggleDropdownSort={toggleDropdownSort}
            />
            <FilterDropdown
              status={status}
              filter={filter}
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
        </div>
      </div>
    </div>
  );
};

export default TopBar;
