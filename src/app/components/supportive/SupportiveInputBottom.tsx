"use client";
import React from "react";

interface SupportiveInputProps {
  labelEn: string;
  labelAmh: string;
  value: string;
  onChange: (val: string) => void;
  error?: string;
  id: string;
  status: any
}

export default function SupportiveInputBottom({
  labelEn,
  labelAmh,
  value,
  onChange,
  error,
  id,
  status,
}: SupportiveInputProps) {
  return (
    <div className="md:w-[49%]">
      <label htmlFor={id} className="text-[13px] sm:text-[16px]">
         {status.setting?.lang === "en" ? labelEn : labelAmh}
      </label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="border border-gray-300 p-1 rounded-md w-full"
        id={id}
      />
      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  );
}
