import React from "react";
import { useGlobalState } from "@/app/globalContext/GlobalState";

interface Props {
  menuVisible: boolean;
  setMenuVisible: (v: boolean) => void;
}

export default function MenuToggleButton({
  menuVisible,
  setMenuVisible,
}: Props) {
  const { status } = useGlobalState();

  return (
    <button
      onClick={() => setMenuVisible(!menuVisible)}
      className={`fixed top-20 left-4 z-50 px-4 py-1 rounded-md text-white shadow-md cursor-pointer ${
        status.setting?.theme === "light"
          ? "bg-blue-600 hover:bg-blue-700"
          : "bg-blue-500 hover:bg-blue-600"
      }`}
    >
      {menuVisible
        ? status.setting?.lang === "en"
          ? "Close Menu"
          : "ማውጫ ይዝጉ"
        : status.setting?.lang === "en"
        ? "Open Menu"
        : "ማውጫ ይክፈቱ"}
    </button>
  );
}
