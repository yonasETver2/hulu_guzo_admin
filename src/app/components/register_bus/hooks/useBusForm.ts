import { useState } from "react";
import { CONST } from "../../../../tools/constants";

export function useBusForm() {
  const [plate, setPlate] = useState("");
  const [busCode, setBusCode] = useState("");
  const [busType, setBusType] = useState("");
  const [passSeat, setPassSeat] = useState("");
  const [errors, setErrors] = useState<any>({});
  const [isOpenBusType, setIsOpenBusType] = useState(false);

  const busTypeName = [{ option: "Large Bus" }, { option: "Min Bus" }];
  const transporterID = CONST.transporterID.id;

  const toggleDropdownBusType = () => setIsOpenBusType(!isOpenBusType);

  const handleBusSelect = (type: string) => {
    setBusType(type);
    setIsOpenBusType(false);

    if (type === "Large Bus") setPassSeat("64");
    else if (type === "Min Bus") setPassSeat("46");
    else setPassSeat("");
  };

  const validate = () => {
    const newErrors: any = {};
    if (!/^[A-Za-z0-9\/\-\s]{10,13}$/.test(plate))
      newErrors.plate = "Invalid plate";
    if (!/^[A-Za-z0-9]{6}$/.test(busCode))
      newErrors.busCode = "Invalid bus code";
    if (!busType) newErrors.busType = "Select bus type";
    const seatNum = Number(passSeat);
    if (isNaN(seatNum) || seatNum < 45 || seatNum > 70)
      newErrors.passSeat = "Invalid seats";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await fetch("/api/bus/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plate,
          busCode,
          busType,
          passSeat,
          transporterID,
        }),
      });
      const data = await res.json();
      if (!data.success) alert(data.error);
      else {
        alert("Bus registered successfully!");
        setPlate("");
        setBusCode("");
        setBusType("");
        setPassSeat("");
      }
    } catch {
      alert("Something went wrong.");
    }
  };

  return {
    plate,
    setPlate,
    busCode,
    setBusCode,
    busType,
    passSeat,
    errors,
    isOpenBusType,
    busTypeName,
    toggleDropdownBusType,
    handleBusSelect,
    handleSubmit,
  };
}
