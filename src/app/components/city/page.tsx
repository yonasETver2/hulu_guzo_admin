"use client";
import React from "react";
import { useGlobalState } from "@/app/globalContext/GlobalState";
import useUserMenu from "@/app/components/commonHooks/menu/useUserMenu";
import MenuToggleButton from "@/app/components/commonHooks/menu/MenuToggleButton";
import SideMenu from "@/app/components/commonHooks/menu/SideMenu";
import CityForm from "./CityForm";

export default function City() {
  const { status } = useGlobalState();
  const { menuVisible, setMenuVisible } = useUserMenu();

  return (
    <div className="px-4">
      <MenuToggleButton
        menuVisible={menuVisible}
        setMenuVisible={setMenuVisible}
      />
      <SideMenu menuVisible={menuVisible} count={3} />

      <div
        className={`fixed top-0 left-0 w-full flex justify-center z-40 pt-27 pb-4 ${
          status.setting?.theme === "light" ? "bg-white" : "bg-black"
        }`}
      >
        <p className="text-lg sm:text-2xl font-semibold">
          {status.setting?.lang === "en"
            ? "Register Destination City"
            : "መዳረሻ ከተማ ይመዝግቡ"}
        </p>
      </div>

      <div className="flex justify-center smc-mt sm-mtc-top mt-[95px] sm:mt-[110px] md:mt-[100px]">
        <CityForm />
      </div>
    </div>
  );
}
