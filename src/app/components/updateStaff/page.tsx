"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useGlobalState } from "@/app/globalContext/GlobalState";
import useUserMenu from "@/app/components/commonHooks/menu/useUserMenu";
import MenuToggleButton from "@/app/components/commonHooks/menu/MenuToggleButton";
import SideMenu from "@/app/components/commonHooks/menu/SideMenu";

export default function UpdateStaff() {
  const { status } = useGlobalState();
  const { menuVisible, setMenuVisible } = useUserMenu();

  return (
    <div>
      <MenuToggleButton
        menuVisible={menuVisible}
        setMenuVisible={setMenuVisible}
      />
      <SideMenu menuVisible={menuVisible} count={6} />

      {/**top title */}
      <div
        className={`fixed top-0 left-0 w-full flex justify-center z-40 pt-27 pb-4 ${
          status.setting?.theme === "light" ? "bg-white" : "bg-black"
        }`}
      >
        <p className="text-lg sm:text-2xl font-semibold">
          {" "}
          {status.setting?.lang === "en" ? "Update staff" : "ሰራተኛ ያስተካክሉ"}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 px-4 mt-30">
        {/* Menu Button 1 */}
        <Link
          href="/components/updateDriver/"
          className={`relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition-transform ${
            status.setting?.theme === "light" ? "bg-gray-100" : "bg-gray-600"
          }`}
        >
          <Image
            src="/assets/images/driver/car_driver.svg" // replace with your image path
            alt="Menu 1"
            fill
            className="object-contain"
          />
          <div className="absolute bottom-0 w-full bg-black/50 text-white text-center py-2 text-sm sm:text-base">
            {status.setting?.lang === "en" ? "Driver" : "ሹፌር"}
          </div>
        </Link>

        {/* Menu Button 2 */}
        <Link
          href="/components/updateCondactor/"
          className={`relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition-transform ${
            status.setting?.theme === "light" ? "bg-gray-100" : "bg-gray-600"
          }`}
        >
          <Image
            src="/assets/images/driver/car_conductor.svg"
            alt="Menu 2"
            fill
            className="object-contain"
          />
          <div className="absolute bottom-0 w-full bg-black/50 text-white text-center py-2 text-sm sm:text-base">
            {status.setting?.lang === "en" ? "Conductor" : "ረዳት"}
          </div>
        </Link>
      </div>
    </div>
  );
}
