"use client"; // Ensure this is a client component

import React, { useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { useAllowedMenu } from "../hooks/useAllowedMenu";
import { useGlobalState } from "@/app/globalContext/GlobalState";
import { getMenuItems } from "@/tools/constants"; // ✅ static import

interface Props {
  menuVisible: boolean;
  count: number;
}

interface MenuItem {
  id: number;
  href: string;
  label: string;
}

export default function SideMenu({ menuVisible, count }: Props) {
  const { status } = useGlobalState();
  const { allowedMenuIds, loading } = useAllowedMenu();

  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // ✅ Memoize menu items
  const filtered: MenuItem[] = useMemo(() => {
    const items: MenuItem[] = getMenuItems(status.setting?.lang || "en");
    return items.filter((item) => allowedMenuIds.includes(item.id));
  }, [allowedMenuIds, status.setting?.lang]);

  // ✅ Scroll selected item into view
  useEffect(() => {
    if (!menuVisible) return;

    const index = filtered.findIndex((item) => item.id === count);
    const el = itemRefs.current[index];
    if (!el) return;

    const containerTop = containerRef.current?.scrollTop ?? 0;
    const containerHeight = containerRef.current?.clientHeight ?? 0;

    const elTop = el.offsetTop;
    const elBottom = elTop + el.offsetHeight;
    const containerBottom = containerTop + containerHeight;

    if (elTop < containerTop || elBottom > containerBottom) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [menuVisible, count, filtered]);

  if (!menuVisible) return null;

  return (
    <div
      ref={containerRef}
      className={`fixed top-30 left-4 z-45 w-64 p-2 space-y-2 shadow-lg rounded ${
        status.setting?.theme === "light"
          ? "bg-white"
          : "bg-gray-900 text-white"
      }`}
      style={{ maxHeight: "60vh", overflowY: "auto" }}
    >
      {loading ? (
        <p>{status.setting?.lang === "en" ? "Loading..." : "በመጫን ላይ..."}</p>
      ) : filtered.length === 0 ? (
        <p>
          {status.setting?.lang === "en"
            ? "No menu available"
            : "ምንም ማውጫ አልተገኘም"}
        </p>
      ) : (
        filtered.map((item, idx) => (
          <Link key={item.id} href={item.href}>
            <button
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className={`cursor-pointer w-full py-1 px-2 mb-1 rounded-md ${
                item.id === count
                  ? "bg-[#5376f6] text-white"
                  : status.setting?.theme === "light"
                  ? "bg-gray-200 hover:bg-gray-300"
                  : "bg-gray-700 hover:bg-gray-600"
              }`}
            >
              {item.label}
            </button>
          </Link>
        ))
      )}
    </div>
  );
}
