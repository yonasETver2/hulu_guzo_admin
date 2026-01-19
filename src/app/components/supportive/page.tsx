"use client";
import React, { useState, useEffect } from "react";
import { useGlobalState } from "@/app/globalContext/GlobalState";
import useUserMenu from "@/app/components/commonHooks/menu/useUserMenu";
import MenuToggleButton from "@/app/components/commonHooks/menu/MenuToggleButton";
import SideMenu from "@/app/components/commonHooks/menu/SideMenu";
import SupportiveForm from "./SupportiveForm";

function DriverP() {
  const { status } = useGlobalState();
  const { menuVisible, setMenuVisible } = useUserMenu();

  const [currentDate, setCurrentDate] = useState("");
  const [fName, setFName] = useState("");
  const [mName, setMName] = useState("");
  const [lName, setLName] = useState("");
  const [fNameAmh, setFNameAmh] = useState("");
  const [mNameAmh, setMNameAmh] = useState("");
  const [lNameAmh, setLNameAmh] = useState("");
  const [sex, setSex] = useState("");
  const [dLicense, setDLicense] = useState("");
  const [nID, setNID] = useState("");
  const [errors, setErrors] = useState<any>({});

  useEffect(() => {
    const today = new Date();
    setCurrentDate(today.toISOString().split("T")[0]);
  }, []);

  const validate = () => {
    const newErrors: any = {};

    if (!/^[A-Za-z]+$/.test(fName.trim())) {
      newErrors.fName =
        status.setting?.lang === "en"
          ? "First name must contain only letters"
          : "የመጀመሪያ ስም ፊደላት ብቻ መሆን አለበት";
    }
    if (!/^[A-Za-z]+$/.test(mName.trim())) {
      newErrors.mName =
        status.setting?.lang === "en"
          ? "Middel name must contain only letters"
          : "የአባት ስም ፊደላት ብቻ መሆን አለበት";
    }
    if (!/^[A-Za-z]+$/.test(lName.trim())) {
      newErrors.lName =
        status.setting?.lang === "en"
          ? "Last name must contain only letters"
          : "የአያት ስም ፊደላት ብቻ መሆን አለበት";
    }

    //for amharic name
    if (!/^[\u1200-\u137F ]+$/.test(fNameAmh.trim())) {
      newErrors.fNameAmh =
        status.setting?.lang === "en"
          ? "First name must contain only Amharic letters"
          : "የመጀመሪያ ስም የአማርኛ ፊደላት ብቻ መሆን አለበት";
    }
    if (!/^[\u1200-\u137F ]+$/.test(mNameAmh.trim())) {
      newErrors.mNameAmh =
        status.setting?.lang === "en"
          ? "Middel name must contain only Amharic letters"
          : "የአባት ስም የአማርኛ ፊደላት ብቻ መሆን አለበት";
    }
    if (!/^[\u1200-\u137F ]+$/.test(lNameAmh.trim())) {
      newErrors.lNameAmh =
        status.setting?.lang === "en"
          ? "Last name must contain only Amharic letters"
          : "የአያት ስም የአማርኛ ፊደላት ብቻ መሆን አለበት";
    }

    if (!sex) {
      newErrors.sex =
        status.setting?.lang === "en" ? "Please select sex" : "ፆታ እባክዎን ይምረጡ";
    }

    if (!/^\d{6}$/.test(dLicense.trim())) {
      newErrors.dLicense =
        status.setting?.lang === "en"
          ? "Driver license must be exactly 6 digits"
          : "መንጃ ፍቃድ ቁጥር 6 አሃዝ መሆን አለበት";
    }

    if (!/^\d{12}$/.test(nID.trim())) {
      newErrors.nID =
        status.setting?.lang === "en"
          ? "National ID must be exactly 12 digits"
          : "ብሄራዊ መታወቂያ ቁጥር 12 አሃዝ መሆን አለበት";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await fetch("/api/supportive_staff", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fName,
          mName,
          lName,
          fNameAmh,
          mNameAmh,
          lNameAmh,
          sex,
          dLicense,
          nID,
          currentDate,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      alert(
        status.setting?.lang === "en"
          ? "Conductor registered successfully!"
          : " አጋዥ ተመዝግቧል!"
      );

      // Reset fields
      setFName("");
      setMName("");
      setLName("");
      setFNameAmh("");
      setMNameAmh("");
      setLNameAmh("");
      setSex("");
      setDLicense("");
      setNID("");
    } catch (error: any) {
      alert(
        status.setting?.lang === "en"
          ? error.message
          : "ስህተት ተከስቷል። " + error.message
      );
    }
  };

  return (
    <div className="p-4">
      <MenuToggleButton
        menuVisible={menuVisible}
        setMenuVisible={setMenuVisible}
      />
      <SideMenu menuVisible={menuVisible} count={5} />

      <div
        className={`fixed top-0 left-0 w-full flex justify-center z-40 pt-27 pb-4 ${
          status.setting?.theme === "light" ? "bg-white" : "bg-black"
        }`}
      >
        <p className="text-lg sm:text-2xl font-semibold">
          {status.setting?.lang === "en"
            ? "Register Bus Conductor"
            : "ረዳት ይመዝግቡ"}
        </p>
      </div>

      <div className="flex justify-center  mt-[70px]">
        <SupportiveForm
          fName={fName}
          setFName={setFName}
          mName={mName}
          setMName={setMName}
          lName={lName}
          setLName={setLName}
          fNameAmh={fNameAmh}
          setFNameAmh={setFNameAmh}
          mNameAmh={mNameAmh}
          setMNameAmh={setMNameAmh}
          lNameAmh={lNameAmh}
          setLNameAmh={setLNameAmh}
          sex={sex}
          setSex={setSex}
          dLicense={dLicense}
          setDLicense={setDLicense}
          nID={nID}
          setNID={setNID}
          currentDate={currentDate}
          setCurrentDate={setCurrentDate}
          errors={errors}
          handleSubmit={handleSubmit}
          status={status}
        />
      </div>
    </div>
  );
}

export default function Driver() {
  return <DriverP />;
}
