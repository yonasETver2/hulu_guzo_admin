"use client";
import React, { useEffect, useRef, useState } from "react";
import { useGlobalState } from "@/app/globalContext/GlobalState";
import useUserMenu from "@/app/components/commonHooks/menu/useUserMenu";
import MenuToggleButton from "@/app/components/commonHooks/menu/MenuToggleButton";
import SideMenu from "@/app/components/commonHooks/menu/SideMenu";
import { useCityList } from "../commonHooks/cityList/useCityList";
import StickyTopMenu from "./stickyTopMenu/StickyTopMenu";
import StationRowWithInfo from "./StationRow/StationRowWithInfo";

interface OtherStation {
  name?: string;
  lat?: number | "";
  long?: number | "";
}

type SortItem = { key: "from" | "to"; list: string };

type SortKey = "from" | "to";
export default function AssignStation() {
  const { status } = useGlobalState();
  const lang = status.setting?.lang || "en"; // get current language
  const { menuVisible, setMenuVisible } = useUserMenu();

  const [isOpenSort, setIsOpenSort] = useState(false);
  const [isPencil, setIsPencil] = useState<number | null>(null);

  const [isOpenFilter, setIsOpenFilter] = useState(false);

  const [isVisibleInfo, setIsVisibleInfo] = useState<number | null>(null);

  const [otherStationCount, setOtherStationCount] = useState(0);

  //handle filed change
  const handleExtraFieldChange = (field: string, value: any) => {
    setExtraInfo((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleOtherStationChange = (count: number) => {
    if (isNaN(count) || count < 0) return;
    setOtherStationCount(count);
    setExtraInfo((prev) => ({
      ...prev,
      otherStationCount: count,
      otherStations: Array(count).fill({ name: "", lat: "", long: "" }),
    }));
  };

  // for different stations
  const handleOtherStationNameChange = (index: number, value: string) => {
    setExtraInfo((prev) => {
      const updated = [...prev.otherStations];
      updated[index] = { ...updated[index], name: value };
      return { ...prev, otherStations: updated };
    });
  };

  const handleOtherStationLatChange = (index: number, value: string) => {
    setExtraInfo((prev) => {
      const updated = [...prev.otherStations];
      updated[index] = {
        ...updated[index],
        lat: Number(value), // store as string, convert to number later if needed
      };
      return { ...prev, otherStations: updated };
    });
  };

  const handleOtherStationLongChange = (index: number, value: string) => {
    setExtraInfo((prev) => {
      const updated = [...prev.otherStations];
      updated[index] = { ...updated[index], long: Number(value) };
      return { ...prev, otherStations: updated };
    });
  };

  {
    /**for extra information */
  }

  const toggleDropdownSort = () => setIsOpenSort(!isOpenSort);
  const toggleDropdownFilter = () => setIsOpenFilter(!isOpenFilter);

  const handelPencil = (index: number | null) => setIsPencil(index);

  const handleVisibility = (index: number | null) => {
    setIsVisibleInfo(index === isVisibleInfo ? null : index);
  };

  //for destination and departure

  const cityList = useCityList(lang);
  const currentDateThis = new Date();
  const formattedDate = currentDateThis.toISOString().split("T")[0];
  const newDate = new Date(currentDateThis);
  newDate.setFullYear(newDate.getFullYear() + 3);
  const newFormattedDate = newDate.toISOString().split("T")[0];
  // states for sorting
  const [sortColumn, setSortColumn] = useState("source_city");
  const [sortIndex, setSortIndex] = useState(5);
  const [sortDirection, setSortDirection] = useState("asc");
  const [filterCitySource, setFilterCitySource] = useState("");
  const [filterCityDestination, setFilterCityDestination] = useState("");
  const [filterStart, setFilterStart] = useState(formattedDate);
  const [filterEnd, setFilterEnd] = useState(newFormattedDate);
  /**city */
 const [cityDropdownOpenIndex, setCityDropdownOpenIndex] = useState<number | null>(null);

  const [selectedCities, setSelectedCities] = useState<{
    [key: number]: string;
  }>({});

  const infoRef = useRef<HTMLDivElement | null>(null);
  const [isOpenForm, setIsOpenForm] = useState<number | null>(null);
  const [crossHover, setCrossHover] = useState<number | null>(null);
  const [editStation, setEditStation] = useState<number | null>(null);

  // list data from API
  const [busList, setBusList] = useState([]);

  // fetch data
  const fetchData = async (
    column = sortColumn,
    direction = sortDirection,
    sourceCity = filterCitySource,
    destinationCity = filterCityDestination
  ) => {
    try {
      const res = await fetch("/api/listForStation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sortColumn: column,
          sortDirection: direction,
          sourceCity,
          destinationCity,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setBusList(data.data);
      }
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  //information for station
  const [extraInfo, setExtraInfo] = useState<{
    distance: number;
    duration: number;
    boarding: string;
    latBording: number | "";
    longBording: number | "";
    otherStationCount: number;
    otherStations: OtherStation[];
  }>({
    distance: 0,
    duration: 0,
    boarding: "",
    latBording: "",
    longBording: "",
    otherStationCount: 0,
    otherStations: [],
  });

  const validate = () => {
    const errors: Record<string, string> = {};

    // Distance
    const dist = Number(extraInfo.distance);
    if (
      extraInfo.distance.toString().trim() === "" ||
      isNaN(dist) ||
      dist < 200 ||
      dist > 1000
    ) {
      errors.distance = "Distance must be between 200 and 1000 km";
    }

    // Duration
    const dur = Number(extraInfo.duration);
    if (
      extraInfo.duration.toString().trim() === "" ||
      isNaN(dur) ||
      dur < 2 ||
      dur > 12
    ) {
      errors.duration = "Duration must be between 2h and 12h";
    }

    // Boarding name
    if (!extraInfo.boarding?.trim()) {
      errors.boarding = "Boarding Station cannot be empty";
    }

    // Boarding latitude
    if (extraInfo.latBording.toString().trim() === "") {
      errors.latBording = "Latitude cannot be empty";
    } else {
      const lat = Number(extraInfo.latBording);
      if (isNaN(lat) || lat < -90 || lat > 90) {
        errors.latBording = "Latitude must be between -90 and 90";
      }
    }

    // Boarding longitude
    if (extraInfo.longBording.toString().trim() === "") {
      errors.longBording = "Longitude cannot be empty";
    } else {
      const lng = Number(extraInfo.longBording);
      if (isNaN(lng) || lng < -180 || lng > 180) {
        errors.longBording = "Longitude must be between -180 and 180";
      }
    }

    // Other stations
    extraInfo.otherStations.forEach((station, i) => {
      const lat = parseFloat(station.lat?.toString() || "0");
      const lng = parseFloat(station.long?.toString() || "0");

      if (!station.name?.trim()) {
        errors[`otherStation_${i}`] = `Station ${i + 1} name cannot be empty`;
      }

      if (station.lat === "" || isNaN(lat) || lat < -90 || lat > 90) {
        errors[`otherStationLat_${i}`] = `Latitude for station ${
          i + 1
        } must be between -90 and 90`;
      }

      if (station.long === "" || isNaN(lng) || lng < -180 || lng > 180) {
        errors[`otherStationLong_${i}`] = `Longitude for station ${
          i + 1
        } must be between -180 and 180`;
      }
    });

    if (Object.keys(errors).length > 0) {
      alert(Object.values(errors).join("\n"));
      return false;
    }

    return true;
  };

  const handelSubmit = async (
    source_city: string,
    destination_city: string
  ) => {
    if (!validate()) return;

    try {
      const apiUrl = editClick ? "/api/station/update" : "/api/station/insert";

      // Prepare extraInfo: convert empty strings to null
      const preparedExtraInfo = {
        ...extraInfo,
        latBording:
          extraInfo.latBording === "" ? null : Number(extraInfo.latBording),
        longBording:
          extraInfo.longBording === "" ? null : Number(extraInfo.longBording),

        otherStations: extraInfo.otherStations.map((s) => ({
          name: s.name || null,
          lat: s.lat === "" ? null : Number(s.lat),
          long: s.long === "" ? null : Number(s.long),
        })),
      };

      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          source_city: source_city,
          destination_city: destination_city,
          extraInfo: preparedExtraInfo,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(`Error: ${data.message}`);
        return;
      }

      alert("Task Successfully!");
      extraInfo.distance = 0;
      extraInfo.duration = 0;
      extraInfo.boarding = "";
      extraInfo.latBording = "";
      extraInfo.longBording = "";
      extraInfo.otherStationCount = 0;
      extraInfo.otherStations = [];
    } catch (error) {
      console.error("API Error:", error);
      alert("Something went wrong. Check console for details.");
    }
  };

  // run once on mount, but always respect current sort state
  useEffect(() => {
    fetchData();
  }, [
    sortColumn,
    sortDirection,
    filterStart,
    filterEnd,
    filterCitySource,
    filterCityDestination,
  ]); // ⬅ re-fetch when sort changes

  // handle sorting
  const handelSortFilterPara = ({
    index = 0,
    sortDirection = "asc",
    filtCitySource = "",
    filtCityDest = "",
  } = {}) => {
    let column = "source_city"; // default
    if (index === 0)
      column =
        status.setting?.lang === "en" ? "source_city" : "source_city_amh";
    else if (index === 1)
      column =
        status.setting?.lang === "en"
          ? "destination_city"
          : "destination_city_amh";

    setSortColumn(column);
    setSortDirection(sortDirection);
    setSortIndex(index);

    // immediately fetch with new sort
    fetchData(column, sortDirection, filtCitySource, filtCityDest);
  };

  const sort: SortItem[] =
    status.setting?.lang === "en"
      ? [
          { key: "from", list: "Source C" },
          { key: "to", list: "Destination C" },
        ]
      : [
          { key: "from", list: "መነሻ ከተማ" },
          { key: "to", list: "መዳረሻ ከተማ" },
        ];

  const [sortDirections, setSortDirections] = useState<
    Record<SortKey, "asc" | "desc">
  >({
    from: "asc",
    to: "asc",
  });
  //object array
  const filter =
    status.setting?.lang === "en"
      ? [
          {
            option: "From",
          },
          {
            option: "To",
          },
        ]
      : [
          {
            option: "ከ",
          },
          {
            option: "እስከ",
          },
        ];

  /**Methods.......... */

  /**handling sort */
  const handleSortClick = (sortItem: { key: SortKey }, index: number) => {
    const newDirection =
      sortDirections[sortItem.key] === "asc" ? "desc" : "asc";

    setSortDirections((prev) => ({
      ...prev,
      [sortItem.key]: newDirection,
    }));

    handelSortFilterPara({
      index,
      sortDirection: newDirection,
    });
  };

  const applyFilter = () => {
    const sourceCity = selectedCities[0] || "";
    const destinationCity = selectedCities[1] || "";

    // check if at least one filter is provided
    if (!sourceCity && !destinationCity) {
      alert("Please provide at least one filter value.");
      return;
    }

    // call fetchData with current filter values
    fetchData(sortColumn, sortDirection, sourceCity, destinationCity);

    // optionally close the filter dropdown
    setIsOpenFilter(false);
  };

  // Clear input whenever language changes
  useEffect(() => {
    setSelectedCities({}); // or set each index to ""
    setCityDropdownOpenIndex(null); // close dropdown if open
  }, [status.setting?.lang]);
  const [editClick, setEditClick] = useState(false);

  const handelFormOpen = (index: number | null) => {
    setEditStation(null);
    setIsOpenForm(index);
    setEditClick(false);
  };

  const handelFormOpenTwo = (index: number | null) => {
    setIsOpenForm(index);
  };

  const handelCrossHover = (index: number | null) => {
    setCrossHover(index);
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      // TypeScript knows that event.target might be Node
      if (infoRef.current && !infoRef.current.contains(event.target as Node)) {
        setIsOpenForm(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handelEditStation = (index: number) => {
    handelFormOpenTwo(index);
    setEditStation(index + 1);
    setEditClick(true);
  };

  return (
    <div className="p-4">
      <MenuToggleButton
        menuVisible={menuVisible}
        setMenuVisible={setMenuVisible}
      />

      {/* Side menu */}

      <SideMenu menuVisible={menuVisible} count={8} />

      {/**top title */}
      <div
        className={`fixed top-0 left-0 w-full flex justify-center z-40 pt-26  pb-6 ${
          status.setting?.theme === "light" ? "bg-white" : "bg-black"
        }`}
      >
        <p className="text-lg sm:text-2xl font-semibold">
          {" "}
          {status.setting?.lang === "en"
            ? "Assigne Bus Station"
            : "የአውቶቢስ ጣቢያ ይመድቡ"}
        </p>
      </div>

      <div className="mt-17 sm:mt-17 md:mt-14 lg:mt-16">
        <StickyTopMenu
          status={status}
          isOpenSort={isOpenSort}
          toggleDropdownSort={toggleDropdownSort}
          sort={sort}
          sortIndex={sortIndex}
          sortDirections={sortDirections}
          handleSortClick={handleSortClick}
          isOpenFilter={isOpenFilter}
          toggleDropdownFilter={toggleDropdownFilter}
          filter={filter}
          selectedCities={selectedCities}
          setSelectedCities={setSelectedCities} // ✅ new
          cityList={cityList}
          cityDropdownOpenIndex={cityDropdownOpenIndex}
          setCityDropdownOpenIndex={setCityDropdownOpenIndex}
          applyFilter={applyFilter}
        />
        {/* Table Header */}
        <div className="flex justify-center mt-2">
          <div className="overflow-x-auto ">
            <div
              className={`flex  space-x-1 sm:space-x-2 ${
                status.setting?.theme === "light"
                  ? "bg-gray-200"
                  : "bg-gray-500"
              }`}
            >
              <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[90px] text-[13px] sm:text-[16px]">
                {status.setting?.lang === "en" ? "SN" : "ተ.ቁ"}
              </p>
              <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[250px] md:w-[348px] text-[13px] sm:text-[16px]">
                {status.setting?.lang === "en" ? "Source City" : "መነሻ ከተማ"}
              </p>
              <p className="border border-gray-300 rounded-sm flex justify-center items-center w-[250px] md:w-[347px] text-[13px] sm:text-[16px]">
                {status.setting?.lang === "en"
                  ? "Destination City"
                  : "መዳረሻ ከተማ"}
              </p>
              <p className="border border-gray-300 w-[150px] text-[13px] sm:text-[16px] rounded-sm flex justify-center">
                {status.setting?.lang === "en" ? "Stations" : "ጣቢያ"}
              </p>
            </div>
          </div>
        </div>

        {/* list */}
        <div className="w-full">
          <div className="flex justify-center">
            <div className="py-2 space-y-2 overflow-x-auto ">
              <div
                className={`w-full md:h-[360px] overflow-y-auto  ${
                  status.setting?.theme === "light" ? "bg-white" : "bg-black"
                }`}
              >
                {busList.map((row, index) => (
                  <StationRowWithInfo
                    key={index}
                    index={index}
                    row={row}
                    status={status}
                    isOpenForm={isOpenForm}
                    editStation={editStation}
                    editClick={editClick} // ✅ pass it here
                    crossHover={crossHover}
                    isPencil={isPencil}
                    extraInfo={extraInfo}
                    otherStationCount={otherStationCount}
                    handelFormOpen={handelFormOpen}
                    handelEditStation={handelEditStation}
                    handleVisibility={handleVisibility}
                    handelPencil={handelPencil}
                    handelCrossHover={handelCrossHover}
                    handelSubmit={handelSubmit}
                    handleExtraFieldChange={handleExtraFieldChange}
                    handleOtherStationChange={handleOtherStationChange}
                    handleOtherStationNameChange={handleOtherStationNameChange}
                    handleOtherStationLatChange={handleOtherStationLatChange}
                    handleOtherStationLongChange={handleOtherStationLongChange}
                    setExtraInfo={setExtraInfo}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
