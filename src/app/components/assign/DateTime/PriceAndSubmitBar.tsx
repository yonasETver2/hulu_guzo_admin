import React from "react";
import Image from "next/image";

interface Props {
  price: string;
  setPrice: (v: string) => void;
  submitData: () => void;
  theme?: string;
  lang?: string;
}

export default function PriceAndSubmitBar({
  price,
  setPrice,
  submitData,
  theme,
  lang,
}: Props) {
  const import_xcel = () => {
    alert(
      lang === "en"
        ? "This function not yet working."
        : "ይህ አገልግሎት ለጊዜው እየሰራ አይደለም።"
    );
  };
  return (
    <div className="flex justify-between mb-2">
      <div>
        <label className="block" htmlFor="price">
          {lang === "en" ? "Amount" : "ዋጋ"}
        </label>
        <input
          type="number"
          id="price"
          placeholder={lang === "en" ? "Enter price in birr" : "ዋጋ በብር ያስገቡ"}
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className={`border px-2 py-1 rounded-md w-[80%] ${
            theme === "light" ? "border-gray-300" : "border-white"
          }`}
        />
      </div>

      <div className="flex justify-center space-x-2 items-center">
        <button
          onClick={import_xcel}
          className="bg-[#5376f6] hover:bg-[#8ea7f9] cursor-pointer rounded-md"
        >
          <Image
            src="/assets/icons/export-xcl.png"
            height={0}
            width={50}
            alt="xcl"
          />
        </button>
        <button
          onClick={submitData}
          className="bg-[#5376f6] hover:bg-[#8ea7f9] text-white px-4 rounded-md cursor-pointer py-1"
        >
          {lang === "en" ? "Submit" : "ያስገቡ"}
        </button>
      </div>
    </div>
  );
}
