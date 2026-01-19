// hooks/useAllStatesMethod.ts

import { useEffect, useRef, useState } from "react";
import useUserMenu from "../../commonHooks/menu/useUserMenu";
import { useCityList } from "../../commonHooks/cityList/useCityList";
import { useDriver } from "../driver/useDriver";
import { useSupportiveStaff } from "../supportive/useSupportiveStaff";
import { useBusCode } from "../bus/useBusCode";

/* =========================
   TYPES (TS ONLY)
========================= */
interface City {
  en: string;
  am: string;
}

interface Status {
  setting?: {
    lang?: string;
  };
}

type SupportiveOption = {
  value: number; // ensure numeric IDs
  label: string;
};

export function useAllStatesMethod(status: Status, lang: string) {
  const { menuVisible, setMenuVisible } = useUserMenu();

  const fromRef = useRef<HTMLDivElement | null>(null);
  const toRef = useRef<HTMLDivElement | null>(null);

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedCity, setSelectedCity] = useState<string>("");
  const [selectedCityTwo, setSelectedCityTwo] = useState<string>("");
  const [selectedCityAmh, setSelectedCityAmh] = useState<string>("");
  const [selectedCityTwoAmh, setSelectedCityTwoAmh] = useState<string>("");

  const [allClick, setAllClick] = useState<boolean>(true);
  const [fav, setFav] = useState<boolean>(false);
  const [search, setSearch] = useState<boolean>(false);
  const [star, setStar] = useState<boolean>(false);
  const [exchange, setExchnage] = useState<boolean>(false);
  const [exHover, setExHover] = useState<boolean>(false);

  const [isOpenTwo, setIsOpenTwo] = useState<boolean>(false);
  const [searchTwo, setSearchTwo] = useState<boolean>(false);
  const [starTwo, setStarTwo] = useState<boolean>(false);
  const [allClickTwo, setAllClickTwo] = useState<boolean>(true);
  const [favTwo, setFavTwo] = useState<boolean>(false);

  const [isOpenBusCode, setIsOpenBusCode] = useState<boolean>(false);
  const [selectedBusCode, setSelectedBusCode] = useState<string>("");
  const [selectedBusID, setSelectedBusID] = useState<number>(0);

  const [isOpenDriver, setIsOpenDriver] = useState<boolean>(false);
  const [selectedDriver, setSelectedDriver] = useState<string>("");
  const [selectedDriverID, setSelectedDriverID] = useState<number>(0);

  const [isOpenSupportive, setIsOpenSupportive] = useState<boolean>(false);
  const [selectedSupportive, setSelectedSupportive] = useState<string>("");
  const [selectedSupportiveID, setSelectedSupportiveID] = useState<number>(0);

  const cityList = useCityList(lang);
  const driverList = useDriver(lang);
 const supportiveStafList: SupportiveOption[] = useSupportiveStaff(lang);
  const busCodeList = useBusCode();

  /* =========================
     LocalStorage States
  ========================= */
  const [searchedDepartureCities, setSearchedDepartureCities] = useState<City[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("searchedDepartureCities");
      if (saved) {
        return (JSON.parse(saved) as City[]).filter(
          (c: City) => c && c.en && c.am
        );
      }
    }
    return [];
  });

  const [searchedDestinationCities, setSearchedDestinationCities] = useState<City[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("searchedDestinationCities");
      if (saved) {
        return (JSON.parse(saved) as City[]).filter(
          (c: City) => c && c.en && c.am
        );
      }
    }
    return [];
  });

  const [favoriteCities, setFavoriteCities] = useState<City[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("favoriteCities");
      return saved ? (JSON.parse(saved) as City[]) : [];
    }
    return [];
  });

  const [favoriteCitiesTwo, setFavoriteCitiesTwo] = useState<City[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("favoriteCitiesTwo");
      return saved ? (JSON.parse(saved) as City[]) : [];
    }
    return [];
  });

  /* =========================
     METHODS (UNCHANGED)
  ========================= */
  const handelSubmit = () => {
    console.log("Submitting:", {
      selectedCity,
      selectedCityAmh,
      selectedCityTwo,
      selectedCityTwoAmh,
    });

    if (selectedCity && selectedCityAmh) {
      const newCity: City = { en: selectedCity, am: selectedCityAmh };
      setSearchedDepartureCities((prev) => {
        if (prev.some((c: City) => c.en === newCity.en)) return prev;
        return [...prev, newCity];
      });
    }

    if (selectedCityTwo && selectedCityTwoAmh) {
      const newCityTwo: City = { en: selectedCityTwo, am: selectedCityTwoAmh };
      setSearchedDestinationCities((prev) => {
        if (prev.some((c: City) => c.en === newCityTwo.en)) return prev;
        return [...prev, newCityTwo];
      });
    }
  };

  const handelCityInpu = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (status.setting?.lang === "en") {
      setSelectedCity(event.target.value);
    } else {
      setSelectedCityAmh(event.target.value);
    }
  };

  const handelAll = () => {
    setAllClick(true);
    setFav(false);
    setSearch(false);
  };

  const handelFav = () => {
    setAllClick(false);
    setFav(true);
    setSearch(false);
  };

  const handelSearch = () => {
    setAllClick(false);
    setFav(false);
    setSearch(true);
  };

  const handelCity = (cityItem: City) => {
    if (cityItem.en === selectedCityTwo || cityItem.am === selectedCityTwoAmh) {
      alert("Departure and Destination cannot be the same city");
      return;
    }
    setSelectedCity(cityItem.en);
    setSelectedCityAmh(cityItem.am);
    setIsOpen(false);
  };

  const handelCityTwo = (cityItem: City) => {
    if (cityItem.en === selectedCity || cityItem.am === selectedCityAmh) {
      alert("Departure and Destination cannot be the same city");
      return;
    }
    setSelectedCityTwo(cityItem.en);
    setSelectedCityTwoAmh(cityItem.am);
    setIsOpenTwo(false);
  };

  const handelStar = () => setStar(!star);

  const toggleFavorite = (city: City) => {
    handelStar();
    setFavoriteCities((prev) =>
      prev.some((c: City) => c.en === city.en)
        ? prev.filter((c: City) => c.en !== city.en)
        : [...prev, city]
    );
  };

  const handelExHover = () => setExHover(!exHover);

  const handelCityInpuTwo = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (status.setting?.lang === "en") {
      setSelectedCityTwo(event.target.value);
    } else {
      setSelectedCityTwoAmh(event.target.value);
    }
  };

  const handelStarTwo = () => setStarTwo(!starTwo);

  const handelAllTwo = () => {
    setAllClickTwo(true);
    setFavTwo(false);
    setSearchTwo(false);
  };

  const handelFavTwo = () => {
    setAllClickTwo(false);
    setFavTwo(true);
    setSearchTwo(false);
  };

  const handelSearchTwo = () => {
    setAllClickTwo(false);
    setFavTwo(false);
    setSearchTwo(true);
  };

  const toggleFavoriteTwo = (city: City) => {
    handelStarTwo();
    setFavoriteCitiesTwo((prev) =>
      prev.some((c: City) => c.en === city.en)
        ? prev.filter((c: City) => c.en !== city.en)
        : [...prev, city]
    );
  };

  const toggleDropdownBusCode = () => setIsOpenBusCode(!isOpenBusCode);

  const handleBusSelect = (busID: number ,  busCode: string) => {
    setSelectedBusCode(busCode);
    setSelectedBusID(busID);
    setIsOpenBusCode(false);
  };

  const toggleDropdownDriver = () => setIsOpenDriver(!isOpenDriver);

  const handleDriverSelect = (driverID: number, driverName: string) => {
    setSelectedDriver(driverName);
    setSelectedDriverID(driverID);
    setIsOpenDriver(false);
  };

  const toggleDropdownSupportive = () => setIsOpenSupportive(!isOpenSupportive);

  const handleSupportiveSelect = (staffID: number, staffName: string) => {
    setSelectedSupportive(staffName);
    setSelectedSupportiveID(staffID);
    setIsOpenSupportive(false);
  };

  const handelFromFocus = () => {
    setIsOpen(true);
    setIsOpenTwo(false);
  };

  const handelToFocus = () => {
    setIsOpen(false);
    setIsOpenTwo(true);
  };

  const handleExchange = () => {
    const tempEn = selectedCity;
    setSelectedCity(selectedCityTwo);
    setSelectedCityTwo(tempEn);

    const tempAmh = selectedCityAmh;
    setSelectedCityAmh(selectedCityTwoAmh);
    setSelectedCityTwoAmh(tempAmh);
  };

  /* =========================
     EFFECTS (UNCHANGED)
  ========================= */
  useEffect(() => {
    localStorage.setItem(
      "searchedDepartureCities",
      JSON.stringify(searchedDepartureCities)
    );
  }, [searchedDepartureCities]);

  useEffect(() => {
    localStorage.setItem(
      "searchedDestinationCities",
      JSON.stringify(searchedDestinationCities)
    );
  }, [searchedDestinationCities]);

  useEffect(() => {
    localStorage.setItem("favoriteCities", JSON.stringify(favoriteCities));
  }, [favoriteCities]);

  useEffect(() => {
    localStorage.setItem(
      "favoriteCitiesTwo",
      JSON.stringify(favoriteCitiesTwo)
    );
  }, [favoriteCitiesTwo]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (fromRef.current && !fromRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
      if (toRef.current && !toRef.current.contains(event.target as Node)) {
        setIsOpenTwo(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return {
    menuVisible,
    setMenuVisible,
    isOpen,
    setIsOpen,
    selectedCity,
    setSelectedCity,
    selectedCityTwo,
    setSelectedCityTwo,
    selectedCityAmh,
    setSelectedCityAmh,
    selectedCityTwoAmh,
    setSelectedCityTwoAmh,
    allClick,
    setAllClick,
    fav,
    setFav,
    search,
    setSearch,
    star,
    setStar,
    exchange,
    setExchnage,
    exHover,
    setExHover,
    isOpenTwo,
    setIsOpenTwo,
    searchTwo,
    setSearchTwo,
    starTwo,
    setStarTwo,
    allClickTwo,
    setAllClickTwo,
    favTwo,
    setFavTwo,
    isOpenBusCode,
    setIsOpenBusCode,
    selectedBusCode,
    setSelectedBusCode,
    selectedBusID,
    setSelectedBusID,
    isOpenDriver,
    setIsOpenDriver,
    selectedDriver,
    setSelectedDriver,
    selectedDriverID,
    setSelectedDriverID,
    isOpenSupportive,
    setIsOpenSupportive,
    selectedSupportive,
    setSelectedSupportive,
    selectedSupportiveID,
    setSelectedSupportiveID,
    cityList,
    driverList,
    supportiveStafList,
    busCodeList,
    searchedDepartureCities,
    setSearchedDepartureCities,
    searchedDestinationCities,
    setSearchedDestinationCities,
    handelSubmit,
    handelCityInpu,
    handelAll,
    handelFav,
    handelSearch,
    handelCity,
    handelCityTwo,
    handelStar,
    favoriteCities,
    setFavoriteCities,
    toggleFavorite,
    handelExHover,
    handelCityInpuTwo,
    handelStarTwo,
    handelAllTwo,
    handelFavTwo,
    handelSearchTwo,
    favoriteCitiesTwo,
    setFavoriteCitiesTwo,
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
  };
}
