"use client";

import React, { useState } from "react";
import { useSession } from "next-auth/react";
import { useGlobalState } from "@/app/globalContext/GlobalState";
import SearchBar from "./SearchBar";
import MenuGrid from "./MenuGrid";
import { useAllowedMenus } from "./useAllowedMenus";
import { getMenuItems } from "@/tools/constants";
import { filterMenu } from "./filterMenu";

export default function ServicePage() {
  const { status } = useGlobalState();
  const { data: session } = useSession();
  const userId = session?.user?.id;

  const [searchTerm, setSearchTerm] = useState("");
  const { allowedMenuIds, loading, error } = useAllowedMenus(userId);

  const menuItems = getMenuItems(status.setting?.lang);
  const filteredMenu = filterMenu(menuItems, allowedMenuIds, searchTerm);

  return (
    <div
      className={`min-h-screen flex flex-col ${
        status.setting?.theme === "light" ? "bg-gray-100" : "bg-gray-600"
      }`}
    >
      <SearchBar
        theme={status.setting?.theme}
        lang={status.setting?.lang}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <MenuGrid
        theme={status.setting?.theme}
        lang={status.setting?.lang}
        loading={loading}
        error={error}
        items={filteredMenu}
      />
    </div>
  );
}
