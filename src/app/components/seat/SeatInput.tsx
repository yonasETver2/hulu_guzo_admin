import React, { ChangeEvent, KeyboardEvent } from "react";

interface SeatInputProps {
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onKeyDown?: (e: KeyboardEvent<HTMLInputElement>) => void;
}

export default function SeatInput({ value, onChange, onKeyDown }: SeatInputProps) {
  return (
    <input
      type="text"
      value={value}
      onChange={onChange}
      onKeyDown={onKeyDown}
      className="bg-gray-100 text-black border rounded-md
                 w-[90%] text-center text-[12px] md:text-[14px] mb-1"
      autoFocus
    />
  );
}
