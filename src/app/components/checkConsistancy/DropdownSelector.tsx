"use client";
import React, { useState } from "react";
import Image from "next/image";
export default function DropdownSelector({
  options,
  value,
  onChange,
  status,
}: any) {
  const [open, setOpen] = useState(false);
  const [arrowHover, setArrowHover] = useState(false);

  const selectedLabel = options.find((x: any) => x.value === value)?.label;

  const handleArrowHover = () => {
    setArrowHover(!arrowHover);
  };

  return (
    <div className="relative">
      {/* Selected Box */}
      <div
        className={`flex justify-between gap-2 border rounded px-2 py-1 cursor-pointer  min-w-[250px]`}
      >
        {selectedLabel}
        <button onClick={() => setOpen(!open)}>
          <Image
            onMouseEnter={handleArrowHover}
            onMouseLeave={handleArrowHover}
            className={`${open === true ? "rotate-90" : "rotate-270"}  cursor-pointer`}
            src={`${arrowHover === true ? (status.setting?.theme === "light" ? "/assets/icons/angle_left.svg" : "/assets/icons/angle_left_white.svg") : "/assets/icons/angle_left_hover.svg"}`}
            height={24}
            width={24}
            alt="button"
          />
        </button>
      </div>

      {/* Options */}
      {open && (
        <div
          className={`absolute top-10 rounded-md left-0 w-full border  ${status.setting?.theme === "light" ? "bg-white" : "bg-gray-600"} shadow-md z-40`}
        >
          {options.map((opt: any) => (
            <div
              key={opt.value}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
              className={`px-2 py-1 ${
                status.setting?.theme === "light"
                  ? "hover:bg-[#f0f4ff]"
                  : "hover:bg-[#9cb1fa]"
              } cursor-pointer`}
            >
              {opt.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
