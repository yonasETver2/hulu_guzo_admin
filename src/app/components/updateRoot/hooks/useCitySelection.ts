// src/hooks/useCitySelection.ts
import { useEffect, useRef, useState } from "react";
import { useGlobalState } from "@/app/globalContext/GlobalState";

interface City {
  en: string;
  am: string;
  option?: string;
  optionAmh?: string;
}


export default function useCitySelection() {
  const { status } = useGlobalState();

  // dropdown / input states
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState("");
  const [allClick, setAllClick] = useState(true);
  const [fav, setFav] = useState(false);
  const [search, setSearch] = useState(false);
  const [star, setStar] = useState(false);
  const [exchange, setExchnage] = useState(false);
  const [exHover, setExHover] = useState(false);
  const [selectedCityTwo, setSelectedCityTwo] = useState("");
  const [selectedCityAmh, setSelectedCityAmh] = useState("");
  const [selectedCityTwoAmh, setSelectedCityTwoAmh] = useState("");
  const [isOpenTwo, setIsOpenTwo] = useState(false);
  const [searchTwo, setSearchTwo] = useState(false);
  const [starTwo, setStarTwo] = useState(false);
  const [allClickTwo, setAllClickTwo] = useState(true);
  const [favTwo, setFavTwo] = useState(false);
  const [cityList, setCityList] = useState<any[]>([]);

  // favorite lists (localStorage)
  const [favoriteCities, setFavoriteCities] = useState<any[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("favoriteCities");
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  const [favoriteCitiesTwo, setFavoriteCitiesTwo] = useState<any[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("favoriteCitiesTwo");
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  // searched cities lists (localStorage)
 const [searchedDepartureCities, setSearchedDepartureCities] = useState<City[]>(
  () => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("searchedDepartureCities");
      if (saved) {
        return (JSON.parse(saved) as City[]).filter((c: City) => c && c.en && c.am);
      }
    }
    return [];
  }
);

const [searchedDestinationCities, setSearchedDestinationCities] = useState<City[]>(
  () => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("searchedDestinationCities");
      if (saved) {
        return (JSON.parse(saved) as City[]).filter((c: City) => c && c.en && c.am);
      }
    }
    return [];
  }
);


  // persist favorite/searched changes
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

  // load cities from API when language changes
  useEffect(() => {
    async function loadCities() {
      try {
        const res = await fetch("/api/getCities");
        const data = await res.json();

        if (!Array.isArray(data)) {
          console.error("Unexpected data format:", data);
          return;
        }

        const cityOptions = data.map((city) => ({
          en: city.city_name,
          am: city.city_name_amh,
          option:
            status.setting?.lang === "en" ? city.city_name : city.city_name_amh,
          optionAmh: city.city_name_amh,
        }));

        setCityList(cityOptions);
      } catch (error) {
        console.error("Error fetching cities:", error);
      }
    }

    loadCities();
  }, [status.setting?.lang]);

  // handlers for inputs / toggles / favorites
  const handelCityInpu = (event: any) => {
    if (status.setting?.lang === "en") {
      setSelectedCity(event.target.value);
    } else {
      setSelectedCityAmh(event.target.value);
    }
  };

  const handelCityInpuTwo = (event: any) => {
    if (status.setting?.lang === "en") {
      setSelectedCityTwo(event.target.value);
    } else {
      setSelectedCityTwoAmh(event.target.value);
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

  const handelCity = (city: any) => {
    const selectedEn = city?.en;
    const selectedAmh = city?.am;

    if (selectedEn === selectedCityTwo || selectedAmh === selectedCityTwoAmh) {
      alert("Departure and Destination cannot be the same city");
      return;
    }

    setSelectedCity(selectedEn);
    setSelectedCityAmh(selectedAmh);
    setIsOpen(false);
  };

  const handelCityTwo = (city: any) => {
    const selectedEn = city?.en;
    const selectedAmh = city?.am;

    if (selectedEn === selectedCity || selectedAmh === selectedCityAmh) {
      alert("Departure and Destination cannot be the same city");
      return;
    }

    setSelectedCityTwo(selectedEn);
    setSelectedCityTwoAmh(selectedAmh);
    setIsOpenTwo(false);
  };

  const handelStar = () => setStar(!star);
  const handelStarTwo = () => setStarTwo(!starTwo);

  const toggleFavorite = (city: any) => {
    handelStar();
    setFavoriteCities((prev) => {
      if (prev.some((c) => c.en === city.en)) {
        return prev.filter((c) => c.en !== city.en);
      } else {
        return [...prev, city];
      }
    });
  };

  const toggleFavoriteTwo = (city: any) => {
    handelStarTwo();
    setFavoriteCitiesTwo((prev) => {
      if (prev.some((c) => c.en === city.en)) {
        return prev.filter((c) => c.en !== city.en);
      } else {
        return [...prev, city];
      }
    });
  };

  const handelExClick = () => {
    setExchnage(!exchange);
    // swap values
    setSelectedCity(selectedCityTwo);
    setSelectedCityTwo(selectedCity);
  };

  const handelExHover = () => setExHover(!exHover);

  // from/to focus toggles & outside click handling
  const fromRef = useRef<any>(null);
  const toRef = useRef<any>(null);

  const handelFromFocus = () => {
    setIsOpen(true);
    setIsOpenTwo(false);
  };

  const handelToFocus = () => {
    setIsOpen(false);
    setIsOpenTwo(true);
  };

  useEffect(() => {
    function handleClickOutside(event: any) {
      if (fromRef.current && !fromRef.current.contains(event.target)) {
        setIsOpen(false);
      }
      if (toRef.current && !toRef.current.contains(event.target)) {
        setIsOpenTwo(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return {
    // states
    isOpen,
    setIsOpen,
    selectedCity,
    setSelectedCity,
    allClick,
    fav,
    search,
    star,
    exchange,
    exHover,
    selectedCityTwo,
    selectedCityAmh,
    selectedCityTwoAmh,
    isOpenTwo,
    searchTwo,
    starTwo,
    allClickTwo,
    favTwo,
    cityList,
    favoriteCities,
    favoriteCitiesTwo,
    searchedDepartureCities,
    searchedDestinationCities,
    // refs and handlers
    fromRef,
    toRef,
    handelFromFocus,
    handelToFocus,
    handelCityInpu,
    handelCityInpuTwo,
    handelAll,
    handelFav,
    handelSearch,
    handelAllTwo,
    handelFavTwo,
    handelSearchTwo,
    handelCity,
    handelCityTwo,
    handelStar,
    handelStarTwo,
    toggleFavorite,
    toggleFavoriteTwo,
    handelExClick,
    handelExHover,
    setSelectedCityAmh,
    setSelectedCityTwo,
    setSelectedCityTwoAmh,
    setFavoriteCities,
    setFavoriteCitiesTwo,
    setSearchedDepartureCities,
    setSearchedDestinationCities,
  };
}
