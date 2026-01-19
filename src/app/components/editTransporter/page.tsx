"use client";

import React, { useState } from "react";
import { useSession } from "next-auth/react";
import { useGlobalState } from "@/app/globalContext/GlobalState";
import useUserMenu from "@/app/components/commonHooks/menu/useUserMenu";
import MenuToggleButton from "@/app/components/commonHooks/menu/MenuToggleButton";
import SideMenu from "@/app/components/commonHooks/menu/SideMenu";
import TransportForm from "./TransportForm";

export default function InstInfoPage() {
  const { status } = useGlobalState();
  const { data: session } = useSession();
  const { menuVisible, setMenuVisible } = useUserMenu();

  return (
    <div className={`min-h-screen -mt-12 px-4 `}>
      <div className="flex items-start gap-4">
        <MenuToggleButton
          menuVisible={menuVisible}
          setMenuVisible={setMenuVisible}
        />
        <SideMenu menuVisible={menuVisible} count={1} />
        <div className="flex-1 ">
          <TransportForm session={session} />
        </div>
      </div>
    </div>
  );
}
