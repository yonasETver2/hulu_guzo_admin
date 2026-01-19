"use client";
import React from "react";
import { useGlobalState } from "@/app/globalContext/GlobalState";
import useUserMenu from "@/app/components/commonHooks/menu/useUserMenu";
import MenuToggleButton from "@/app/components/commonHooks/menu/MenuToggleButton";
import SideMenu from "@/app/components/commonHooks/menu/SideMenu";

export default function AssignTraveler() {
  const { status } = useGlobalState();
  const { menuVisible, setMenuVisible } = useUserMenu();

  return (
    <div>
      <MenuToggleButton
        menuVisible={menuVisible}
        setMenuVisible={setMenuVisible}
      />
      <SideMenu menuVisible={menuVisible} count={12} />

      {/**top title */}
      <div
        className={`fixed top-0 left-0 w-full flex justify-center z-40 pt-27 pb-4 ${
          status.setting?.theme === "light" ? "bg-white" : "bg-black"
        }`}
      >
        <p className="text-lg sm:text-2xl font-semibold">
          {" "}
          {status.setting?.lang === "en"
            ? "Assign Travel To Bus Conductor"
            : "የጉዞ መስመር ለአውቶቢስ ረዳት ይመድቡ"}
        </p>
      </div>
      <div className="mt-25 text-center text-gray-400">
        <p>This page are not functional as this time</p>
      </div>
    </div>
  );
}
