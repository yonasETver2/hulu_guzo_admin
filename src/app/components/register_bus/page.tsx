"use client";
import React from "react";
import useUserMenu from "@/app/components/commonHooks/menu/useUserMenu";
import MenuToggleButton from "@/app/components/commonHooks/menu/MenuToggleButton";
import SideMenu from "@/app/components/commonHooks/menu/SideMenu";
import BusForm from "./BusForm";

export default function AdminBusPage() {
  const { menuVisible, setMenuVisible } = useUserMenu();

  return (
    <div className="-mt-2">
      {/* Menu button */}
      <MenuToggleButton
        menuVisible={menuVisible}
        setMenuVisible={setMenuVisible}
      />

      {/* Side menu */}
      <SideMenu menuVisible={menuVisible} count={2} />

      {/* Main Bus Form */}
      <BusForm />
    </div>
  );
}
