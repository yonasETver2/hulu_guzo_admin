// src/hooks/useAssignmentForm.ts
import { useEffect, useState } from "react";
import { useGlobalState } from "@/app/globalContext/GlobalState";

export default function useAssignmentForm(fetchDataAfterSubmit?: () => void) {
  const { status } = useGlobalState();

  // date range defaults
  const currentDateThis = new Date();
  const formattedDate = currentDateThis.toISOString().split("T")[0];
  const newDate = new Date(currentDateThis);
  newDate.setFullYear(newDate.getFullYear() + 3);
  const newFormattedDate = newDate.toISOString().split("T")[0];

  const [cityDropdownOpenIndex, setCityDropdownOpenIndex] = useState<
    number | null
  >(null);
  const [selectedCities, setSelectedCities] = useState<any>({});
  const [newPrice, setNewPrice] = useState<number | string>(0);
  const [rootId, setRootId] = useState<string>("");

  const [currentDate, setCurrentDate] = useState<string>(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  });

  const [currentTime, setCurrentTime] = useState<string>(() => {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    return `${hours}:${minutes}`;
  });

  // "now" values used in validate
  const [currentDateNow] = useState<string>(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  });

  const [currentTimeNow] = useState<string>(() => {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    return `${hours}:${minutes}`;
  });

  // For searched cities persistence (used by callers too)
  const [searchedDepartureCities, setSearchedDepartureCities] = useState<any[]>(
    () => {
      if (typeof window !== "undefined") {
        const saved = localStorage.getItem("searchedDepartureCities");
        if (saved) {
          return JSON.parse(saved).filter((c: any) => c && c.en && c.am);
        }
      }
      return [];
    }
  );

  const [searchedDestinationCities, setSearchedDestinationCities] = useState<
    any[]
  >(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("searchedDestinationCities");
      if (saved) {
        return JSON.parse(saved).filter((c: any) => c && c.en && c.am);
      }
    }
    return [];
  });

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

  // validators and API call for update
  const validate = (
    selectedCity: string,
    selectedCityAmh: string,
    selectedCityTwo: string,
    selectedCityTwoAmh: string
  ) => {
    let errors: string[] = [];

    const depCity =
      status.setting?.lang === "en" ? selectedCity : selectedCityAmh;
    const destCity =
      status.setting?.lang === "en" ? selectedCityTwo : selectedCityTwoAmh;

    if (depCity.trim() === "") {
      errors.push("Source city cannot be empty. Keep the old one.");
    }

    if (destCity.trim() === "") {
      errors.push("Destination city cannot be empty. Keep the old one.");
    }

    if (depCity && destCity && depCity === destCity) {
      errors.push("Departure and destination cities cannot be the same.");
    }

    if (currentDate === currentDateNow) {
      errors.push("Change date or keep the old one.");
    }

    if (currentTime === currentTimeNow) {
      errors.push("Change time or keep the old one.");
    }

    const priceNumber = Number(newPrice);
    if (priceNumber < 1000 || priceNumber > 3000) {
      errors.push("Price must be between 1000 and 3000 or keep the old value.");
    }

    if (errors.length > 0) {
      alert(errors.join(", "));
      return false;
    }

    return true;
  };

  const updateBusAssignment = async ({
    assignBusId,
    sourceCity,
    sourceCityAmh,
    destinationCity,
    destinationCityAmh,
    date,
    time,
    pricePerSeat,
  }: any) => {
    try {
      const res = await fetch("/api/updateRoot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          assignBusId,
          sourceCity,
          sourceCityAmh,
          destinationCity,
          destinationCityAmh,
          date,
          time,
          pricePerSeat,
        }),
      });

      const data = await res.json();
      if (data.success) {
        console.log("Bus updated successfully:", data.message);
        if (typeof fetchDataAfterSubmit === "function") fetchDataAfterSubmit();
        return { success: true, message: data.message };
      } else {
        console.error("Update failed:", data.message);
        return { success: false, message: data.message };
      }
    } catch (error) {
      console.error("Update API error:", error);
      return { success: false, message: (error as any).message || "Error" };
    }
  };

  const handelSubmit = async ({
    selectedCityValue,
    selectedCityAmhValue,
    selectedCityTwoValue,
    selectedCityTwoAmhValue,
  }: any) => {
    if (
      validate(
        selectedCityValue,
        selectedCityAmhValue,
        selectedCityTwoValue,
        selectedCityTwoAmhValue
      )
    ) {
      const success = await updateBusAssignment({
        assignBusId: rootId,
        sourceCity: selectedCityValue,
        sourceCityAmh: selectedCityAmhValue,
        destinationCity: selectedCityTwoValue,
        destinationCityAmh: selectedCityTwoAmhValue,
        date: currentDate,
        time: currentTime,
        pricePerSeat: newPrice,
      });

      if (success.success) {
        alert("Submitted successfully");

        if (selectedCityValue && selectedCityAmhValue) {
          const newCity = { en: selectedCityValue, am: selectedCityAmhValue };
          setSearchedDepartureCities((prev) => {
            if (prev.some((c: any) => c.en === newCity.en)) return prev;
            return [...prev, newCity];
          });
        }

        if (selectedCityTwoValue && selectedCityTwoAmhValue) {
          const newCityTwo = {
            en: selectedCityTwoValue,
            am: selectedCityTwoAmhValue,
          };
          setSearchedDestinationCities((prev) => {
            if (prev.some((c: any) => c.en === newCityTwo.en)) return prev;
            return [...prev, newCityTwo];
          });
        }

        // reset form states
        setRootId("");
        setSelectedCities({});
        setNewPrice(0);
        setCurrentDate("");
        setCurrentTime("");
        return true;
      } else {
        alert("Failed to submit. Please try again.");
        return false;
      }
    }
    return false;
  };

  const handelNewPrice = (e: any) => {
    setNewPrice(e.target.value);
  };

  return {
    // date defaults
    formattedDate,
    newFormattedDate,
    // form states
    cityDropdownOpenIndex,
    setCityDropdownOpenIndex,
    selectedCities,
    setSelectedCities,
    newPrice,
    setNewPrice,
    rootId,
    setRootId,
    // date & time
    currentDate,
    setCurrentDate,
    currentTime,
    setCurrentTime,
    // searched
    searchedDepartureCities,
    setSearchedDepartureCities,
    searchedDestinationCities,
    setSearchedDestinationCities,
    // methods
    validate,
    updateBusAssignment,
    handelSubmit,
    handelNewPrice,
  };
}
