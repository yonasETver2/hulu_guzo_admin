import { useState, useEffect } from "react";

type CityData = {
  city_name: string;
  city_name_amh: string;
};

type CityOption = {
  en: string;
  am: string;
  option: string;
};

export function useCityList(lang: string) {
  const [cityList, setCityList] = useState<CityOption[]>([]);

  useEffect(() => {
    async function loadCities() {
      const res = await fetch("/api/getCities");
      const data: CityData[] = await res.json(); // <-- typed

      setCityList(
        data.map((city: CityData) => ({
          en: city.city_name,
          am: city.city_name_amh,
          option: lang === "en" ? city.city_name : city.city_name_amh,
        }))
      );
    }

    loadCities();
  }, [lang]);

  return cityList;
}
