// File: components/Schedule/hooks/useScheduleData.ts
import { useEffect, useRef, useState } from "react";
import * as XLSX from "xlsx";

import { useGlobalState } from "@/app/globalContext/GlobalState";
import { months, currentYear, yearOptions } from "@/tools/constants";

type SortKey = "busCode" | "from" | "to" | "date";
type SortDirection = "asc" | "desc";

export default function useScheduleData() {
  const { status } = useGlobalState();

  const [isOpenSort, setIsOpenSort] = useState(false);
  const [isOpenFilter, setIsOpenFilter] = useState(false);
  const toggleDropdownSort = () => setIsOpenSort(!isOpenSort);
  const toggleDropdownFilter = () => setIsOpenFilter(!isOpenFilter);

  const [cityList, setCityList] = useState<any[]>([]);
  const currentDateThis = new Date();
  const formattedDate = currentDateThis.toISOString().split("T")[0];
  const newDate = new Date(currentDateThis);
  newDate.setFullYear(newDate.getFullYear() + 3);
  const newFormattedDate = newDate.toISOString().split("T")[0];

  const [sortColumn, setSortColumn] = useState("bus_code");
  const [sortIndex, setSortIndex] = useState(7);
  const [sortDirection, setSortDirection] = useState("asc");
  const [filterCitySource, setFilterCitySource] = useState("");
  const [filterCityDestination, setFilterCityDestination] = useState("");
  const [filterStart, setFilterStart] = useState(formattedDate);
  const [filterEnd, setFilterEnd] = useState(newFormattedDate);

  const [cityDropdownOpenIndex, setCityDropdownOpenIndex] = useState<any>(null);
  const [selectedCities, setSelectedCities] = useState<any>({});

  const [scheduleList, setScheduleList] = useState<any[]>([]);
  const [passengers, setPassengers] = useState<any[]>([]);
  const [loadingPassengers, setLoadingPassengers] = useState(false);

  // month / year selection
  const [isExcel, SetIsExcel] = useState(false);
  const [isExcelTwo, setIsExcelTwo] = useState(false);
  const [selectedMonths, setSelectedMonths] = useState<number[]>([]);
  const [fromDate, setFromDate] = useState<string>(
    new Date().toISOString().split("T")[0],
  );
  const [toDate, setToDate] = useState<string>(fromDate);

  const handelExcel = () => SetIsExcel(!isExcel);
  const handelExcelTwo = () => setIsExcelTwo(!isExcelTwo);

  const [selectedOption, setSelectedOption] = useState({
    value: currentYear,
    label: currentYear.toString(),
  });
  const handleChange = (newValue: any) => setSelectedOption(newValue);

  const handleMonthClick = (index: number) => {
    setSelectedMonths((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );
  };

  const sort =
    status.setting?.lang === "en"
      ? [
          { key: "busCode", list: "Bus Code" },
          { key: "from", list: "Source City" },
          { key: "to", list: "Destination C" },
          { key: "date", list: "Date" },
        ]
      : [
          { key: "busCode", list: "የአቶቢስ ቁጥር" },
          { key: "from", list: "መነሻ ከተማ" },
          { key: "to", list: "መዳረሻ ከተማ" },
          { key: "date", list: "ቀን" },
        ];

  const [sortDirections, setSortDirections] = useState<
    Record<SortKey, SortDirection>
  >({
    busCode: "asc",
    from: "asc",
    to: "asc",
    date: "asc",
  });

  const filter =
    status.setting?.lang === "en"
      ? [{ option: "Source City" }, { option: "Destination City" }]
      : [{ option: "መነሻ ከተማ" }, { option: "መዳረሻ ከተማ" }];

  const norm = (s?: string) => (s ?? "").normalize("NFKC").toLowerCase();
  const matchesCity = (cityItem: any, q: string) => {
    const query = norm(q);
    return (
      norm(cityItem.option).includes(query) ||
      norm(cityItem.optionAmh).includes(query)
    );
  };
  const getCityName = (cityItem: any, lang = status.setting?.lang) =>
    lang === "en" ? (cityItem.option ?? "") : (cityItem.optionAmh ?? "");

  useEffect(() => {
    async function loadCities() {
      try {
        const res = await fetch("/api/getCities");
        const data = await res.json();
        if (!Array.isArray(data)) return;
        const cityOptions = data.map((city: any) => ({
          en: city.city_name,
          am: city.city_name_amh,
          option:
            status.setting?.lang === "en" ? city.city_name : city.city_name_amh,
          optionAmh: city.city_name_amh,
        }));
        setCityList(cityOptions);
      } catch (err) {
        console.error(err);
      }
    }
    loadCities();
  }, [status.setting?.lang]);

  // fetch data
  const fetchData = async (
    column = sortColumn,
    direction = sortDirection,
    startDate = filterStart,
    endDate = filterEnd,
    sourceCity = selectedCities[0] || "",
    destinationCity = selectedCities[1] || "",
    yearParam = selectedOption?.value || null,
    monthsParam?: number[],
  ) => {
    try {
      // Make the API request
      const res = await fetch("/api/getBusSchedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          startDate,
          endDate,
          sourceCity,
          destinationCity,
          year: yearParam,
          selectedMonths: monthsParam,
          sortColumn: column,
          sortDirection: direction.toUpperCase(),
        }),
      });

      // Check if the response is OK
      if (!res.ok) {
        throw new Error("Network response was not ok");
      }

      // Parse the JSON response
      const data = await res.json();

      // Log the entire response for debugging
      console.log("Backend response:", data);

      // Check if the response is successful and has data
      if (data.success && Array.isArray(data.data) && data.data.length > 0) {
        setScheduleList(data.data);
      } else {
        // Empty data, set the state to empty arrays
        setScheduleList([]);
        setPassengers([]);
      }
    } catch (error) {
      // Log and handle errors
      console.error("Fetch error:", error);
      setScheduleList([]);
      setPassengers([]);
    }
  };

  useEffect(() => {
    fetchData();
  }, [
    sortColumn,
    sortDirection,
    filterStart,
    filterEnd,
    filterCitySource,
    filterCityDestination,
  ]);

  const handelSortFilterPara = ({
    index = 0,
    sortDirection = "asc",
    filtCitySource = "",
    filtCityDest = "",
    filtStartDate,
    filtEndDate,
  }: {
    index?: number;
    sortDirection?: string;
    filtCitySource?: string;
    filtCityDest?: string;
    filtStartDate?: string;
    filtEndDate?: string;
  } = {}) => {
    let column = "bus_code";
    if (index === 1)
      column =
        status.setting?.lang === "en" ? "source_city" : "source_city_amh";
    else if (index === 2)
      column =
        status.setting?.lang === "en"
          ? "destination_city"
          : "destination_city_amh";
    else if (index === 3) column = "date_assign";

    setSortColumn(column);
    setSortDirection(sortDirection);
    setSortIndex(index);

    fetchData(
      column,
      sortDirection,
      filtStartDate,
      filtEndDate,
      filtCitySource,
      filtCityDest,
    );
  };

  const handleCitySelect = (index: number, value: string) => {
    const citiesArray = Object.values(selectedCities);
    if (
      value !== "" &&
      citiesArray.some((city: any, i: number) => city === value && i !== index)
    ) {
      alert("This city is already selected!");
      return;
    }
    setSelectedCities((prev: any) => ({ ...prev, [index]: value }));
    if (value !== "") setCityDropdownOpenIndex(null);
  };

  const handleSortClick = (
    sortItem: { key: SortKey; list: string },
    index: number,
  ) => {
    const newDirection =
      sortDirections[sortItem.key] === "asc" ? "desc" : "asc";

    setSortDirections((prev) => ({
      ...prev,
      [sortItem.key]: newDirection,
    }));

    handelSortFilterPara({ index, sortDirection: newDirection });
  };

  const handelFilterStart = (e: any) => setFilterStart(e.target.value);
  const handelFilterEnd = (e: any) => setFilterEnd(e.target.value);

  //apply filter
  const applyFilter = () => {
    const sourceCity = selectedCities[0] || "";
    const destinationCity = selectedCities[1] || "";
    const yearParam = selectedOption?.value || new Date().getFullYear();
    const monthsParam =
      selectedMonths.length > 0 ? selectedMonths.map((m) => m + 1) : [];
    fetchData(
      sortColumn,
      sortDirection,
      filterStart,
      filterEnd,
      sourceCity,
      destinationCity,
      yearParam,
      monthsParam,
    );
    setIsOpenFilter(false);
  };

  //remove city when language change
  useEffect(() => {
    setSelectedCities({});
    setCityDropdownOpenIndex(null);
  }, [status.setting?.lang]);

  const fromRef = useRef<any>(null);
  const toRef = useRef<any>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenTwo, setIsOpenTwo] = useState(false);

  //remove when click outside
  useEffect(() => {
    function handleClickOutside(event: any) {
      if (fromRef.current && !fromRef.current.contains(event.target))
        setIsOpen(false);
      if (toRef.current && !toRef.current.contains(event.target))
        setIsOpenTwo(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  //apply filter for selected month
  useEffect(() => {
    if (selectedMonths.length > 0) applyFilter();
  }, [selectedMonths]);

  //convert to 12 hour
  function formatTo12Hour(time24: string) {
    const [hour, minute] = time24.split(":");
    let h = parseInt(hour);
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return `${h}:${minute} ${ampm}`;
  }

  //convert to excel
  const exportToExcel = async () => {
    if (!scheduleList || scheduleList.length === 0) {
      alert("No schedule data to export!");
      return;
    }

    const wb = XLSX.utils.book_new();

    // --- 1️⃣ Add Schedules sheet ---
    const scheduleData = scheduleList.map((item: any, index: number) => ({
      SN: index + 1,
      "Bus Code": item.bus_code,
      "Source City": item.source_city,
      "Destination City": item.destination_city,
      Date: item.travel_date,
      Time: item.travel_time,
      "#Passengers": item.number_of_passengers,
    }));
    const wsSchedules = XLSX.utils.json_to_sheet(scheduleData);
    XLSX.utils.book_append_sheet(wb, wsSchedules, "Schedules");

    // --- 2️⃣ Fetch all passengers in parallel ---
    const fetchPassengerData = async (schedule: any) => {
      const formattedDate = new Date(schedule.travel_date)
        .toISOString()
        .split("T")[0];

      // Ensure HH:MM:SS format
      let formattedTime = schedule.travel_time?.toString().trim() || "00:00";
      if (/AM|PM/i.test(formattedTime)) {
        const [time, modifier] = formattedTime.split(" ");
        let [hours, minutes] = time.split(":").map(Number);
        if (modifier.toUpperCase() === "PM" && hours !== 12) hours += 12;
        if (modifier.toUpperCase() === "AM" && hours === 12) hours = 0;
        formattedTime = `${hours.toString().padStart(2, "0")}:${minutes
          .toString()
          .padStart(2, "0")}:00`;
      } else {
        const [hours = "00", minutes = "00"] = formattedTime.split(":");
        formattedTime = `${hours.padStart(2, "0")}:${minutes.padStart(2, "0")}:00`;
      }

      try {
        const res = await fetch("/api/getBusTravelInfo", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            bus_code: schedule.bus_code,
            source_city: schedule.source_city,
            destination_city: schedule.destination_city,
            date: formattedDate,
            time: formattedTime,
            sort_column: "seat_number",
            sort_direction: "ASC",
          }),
        });

        const data = await res.json();
        if (res.ok && data.data && data.data.length > 0) {
          return data.data.map((p: any) => ({
            ...p,
            bus_code: schedule.bus_code,
            source_city: schedule.source_city,
            destination_city: schedule.destination_city,
            travel_date: formattedDate,
            travel_time: formattedTime,
          }));
        }
      } catch (err) {
        console.error("Error fetching passengers for schedule:", schedule, err);
      }
      return [];
    };

    const passengerArrays = await Promise.all(
      scheduleList.map((schedule) => fetchPassengerData(schedule)),
    );
    const allPassengers = passengerArrays.flat();

    // --- 3️⃣ Add Passengers sheet ---
    if (allPassengers.length > 0) {
      const passengerData = allPassengers.map((p: any, index: number) => ({
        SN: index + 1,
        "Bus Code": p.bus_code,
        "Source City": p.source_city,
        "Destination City": p.destination_city,
        Date: p.travel_date,
        Time: formatTo12Hour(p.travel_time),
        Name: p.full_name,
        Sex: p.sex || "",
        Seat: p.seat_number,
        Phone: p.phone,
      }));

      const wsPassengers = XLSX.utils.json_to_sheet(passengerData);
      XLSX.utils.book_append_sheet(wb, wsPassengers, "Passengers");
    }

    // --- 4️⃣ Save Excel file ---
    XLSX.writeFile(wb, "BusData.xlsx");
  };

  const customStyles = {
    control: (provided: any, state: any) => ({
      ...provided,
      fontSize: "14px",
      color: status.setting?.theme === "light" ? "#000" : "#ffffff",
      minHeight: "32px",
      backgroundColor: status.setting?.theme === "light" ? "white" : "#111628",
      borderColor: state.isFocused ? "#3b82f6" : "#374151",
      "&:hover": {
        borderColor: "#3b82f6",
      },
    }),
    indicatorsContainer: (provided: any) => ({ ...provided, height: "32px" }),
    menuPortal: (base: any) => ({ ...base, zIndex: 1 }),
    menu: (provided: any) => ({
      ...provided,
      maxHeight: "160px",
      overflowY: "auto",
      backgroundColor: status.setting?.theme === "light" ? "white" : "#111628",
      color: status.setting?.theme === "light" ? "#000" : "#ffffff",
      zIndex: 1,
      scrollbarWidth: "none",
      msOverflowStyle: "none",
    }),

    singleValue: (provided: any) => ({
      ...provided,
      color: status.setting?.theme === "light" ? "#000" : "#ffffff",
    }),

    input: (provided: any) => ({
      ...provided,
      color: status.setting?.theme === "light" ? "#000" : "#ffffff",
    }),
    option: (provided: any) => ({
      ...provided,
      backgroundColor:
        status.setting?.theme === "light" ? "#edeef1" : "#6a7083",
      "&:hover": {
        backgroundColor: "#d1dfff",
      },
      color: status.setting?.theme === "light" ? "#000" : "white",
      cursor: "pointer",
    }),
  };

  return {
    status,
    isOpenSort,
    isOpenFilter,
    toggleDropdownSort,
    toggleDropdownFilter,
    cityList,
    sort,
    sortIndex,
    sortDirections,
    handleSortClick,
    filter,
    selectedCities,
    cityDropdownOpenIndex,
    handleCitySelect,
    matchesCity,
    getCityName,
    applyFilter,
    handelFilterStart,
    handelFilterEnd,
    filterStart, // ✅ ADD THIS
    filterEnd, // ✅ ADD THIS
    selectedMonths,
    handleMonthClick,
    months,
    yearOptions,
    selectedOption,
    handleChange,
    customStyles,
    scheduleList,
    exportToExcel,
    handelExcel,
    handelExcelTwo,
    isExcel,
    isExcelTwo,
    loadingPassengers,
    fromRef,
    toRef,
  };
}
