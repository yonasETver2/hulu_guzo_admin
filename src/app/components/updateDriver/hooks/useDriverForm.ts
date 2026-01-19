// /components/updateDriver/useDriverForm.ts
import { useState } from "react";

interface Status {
  setting?: {
    lang?: string;
    theme?: string;
  };
}

export default function useDriverForm(status: Status) {
  const [selectedDriverId, setSelectedDriverId] = useState<number | null>(null);
  const [fName, setFName] = useState("");
  const [mName, setMName] = useState("");
  const [lName, setLName] = useState("");
  const [fNameAmh, setFNameAmh] = useState("");
  const [mNameAmh, setMNameAmh] = useState("");
  const [lNameAmh, setLNameAmh] = useState("");
  const [sex, setSex] = useState("");
  const [dLicense, setDLicense] = useState("");
  const [nID, setNID] = useState("");
  const [currentDate, setCurrentDate] = useState("");
  const [errors, setErrors] = useState<any>({});

  const validate = () => {
    const newErrors: any = {};
    const en = status.setting?.lang === "en";

    if (!/^[A-Za-z]+$/.test(fName.trim()))
      newErrors.fName = en ? "First name must contain only letters" : "የመጀመሪያ ስም ፊደላት ብቻ መሆን አለበት";
    if (!/^[A-Za-z]+$/.test(mName.trim()))
      newErrors.mName = en ? "Middle name must contain only letters" : "የአባት ስም ፊደላት ብቻ መሆን አለበት";
    if (!/^[A-Za-z]+$/.test(lName.trim()))
      newErrors.lName = en ? "Last name must contain only letters" : "የአያት ስም ፊደላት ብቻ መሆን አለበት";

    // Amharic
    if (!/^[\u1200-\u137F ]+$/.test(fNameAmh.trim()))
      newErrors.fNameAmh = en ? "Amharic only" : "የመጀመሪያ ስም አማርኛ";
    if (!/^[\u1200-\u137F ]+$/.test(mNameAmh.trim()))
      newErrors.mNameAmh = en ? "Amharic only" : "የአባት ስም አማርኛ";
    if (!/^[\u1200-\u137F ]+$/.test(lNameAmh.trim()))
      newErrors.lNameAmh = en ? "Amharic only" : "የአያት ስም አማርኛ";

    if (!sex) newErrors.sex = en ? "Select sex" : "ፆታ ይምረጡ";

    if (!/^\d{6}$/.test(dLicense.trim()))
      newErrors.dLicense = en ? "6 digits" : "6 አሃዝ";

    if (!/^\d{12}$/.test(nID.trim()))
      newErrors.nID = en ? "12 digits" : "12 አሃዝ";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const resetForm = () => {
    setSelectedDriverId(null);
    setFName("");
    setMName("");
    setLName("");
    setFNameAmh("");
    setMNameAmh("");
    setLNameAmh("");
    setSex("");
    setDLicense("");
    setNID("");
    setCurrentDate("");
  };

  return {
    // state
    selectedDriverId, setSelectedDriverId,
    fName, setFName,
    mName, setMName,
    lName, setLName,
    fNameAmh, setFNameAmh,
    mNameAmh, setMNameAmh,
    lNameAmh, setLNameAmh,
    sex, setSex,
    dLicense, setDLicense,
    nID, setNID,
    currentDate, setCurrentDate,
    errors, setErrors,

    // logic
    validate,
    resetForm
  };
}
