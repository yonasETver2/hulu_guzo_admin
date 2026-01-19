"use client";
import React from "react";

interface DriverRadioProps {
  labelEn: string;
  labelAmh: string;
  value: string;
  setValue: (val: string) => void;
  error?: string;
  status: any;
}

export default function DriverRadio({
  labelEn,
  labelAmh,
  value,
  setValue,
  error,
  status,
}: DriverRadioProps) {
  return (
    <div>
      <div className="flex space-x-4">
        <label> {status.setting?.lang === "en" ? labelEn : labelAmh}</label>
        <div className="flex space-x-4">
          <label>
            <input
              type="radio"
              name="sex"
              checked={value === "male"}
              onChange={() => setValue("male")}
            />{" "}
            {status.setting?.lang === "en" ? "Male" : "ወንድ"}
          </label>
          <label>
            <input
              type="radio"
              name="sex"
              checked={value === "female"}
              onChange={() => setValue("female")}
            />{" "}
            {status.setting?.lang === "en" ? "Female" : "ሴት"}
          </label>
        </div>
      </div>
      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  );
}
