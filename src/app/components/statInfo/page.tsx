"use client";

import React, { useState, useEffect } from "react";
import useUserMenu from "@/app/components/commonHooks/menu/useUserMenu";
import MenuToggleButton from "@/app/components/commonHooks/menu/MenuToggleButton";
import SideMenu from "@/app/components/commonHooks/menu/SideMenu";

import { useGlobalState } from "@/app/globalContext/GlobalState";

// Custom Hooks
import useBusCodes from "./hooks/useBusCodes";
import useStats from "./hooks/useStats";
import useExport from "./hooks/useExport";
import useChartData from "./hooks/useChartData";

// Modules
import FiltersPanel from "./FiltersPanel";

import TripsChart from "./TripsChart";
import RevenueChart from "./RevenueChart";
import PaymentTypeChart from "./PaymentTypeChart";
import TopRoutesChart from "./TopRoutesChart";
import SeatUtilizationChart from "./SeatUtilizationChart";

export default function StatInfo() {
  const [fullscreenChart, setFullscreenChart] = useState<string | null>(null);
  const today = new Date().toISOString().slice(0, 10);

  const twoYearsBackDate = new Date();
  twoYearsBackDate.setFullYear(twoYearsBackDate.getFullYear() - 2);

  const twoYearsBack = twoYearsBackDate.toISOString().slice(0, 10);

  // Initialize with default values first
  const [fromDate, setFromDate] = useState(twoYearsBack);
  const [toDate, setToDate] = useState(today);

  const { status } = useGlobalState();

  // MENU HOOK
  const { menuVisible, setMenuVisible } = useUserMenu();

  // BUS HOOK (dropdown)
  const bus = useBusCodes();

  // STATS HOOK
  const { stats, loadStats } = useStats();

  // EXPORT HOOK
  const exportTools = useExport(stats, fromDate, toDate, bus.busCodes);

  // Generate chart data
  const charts = useChartData(stats);

  //make chart full screen
  const toggleFullscreen = (chartId: string) => {
    setFullscreenChart(fullscreenChart === chartId ? null : chartId);
  };

  // Update from sessionStorage after component mounts (client-side only)
  useEffect(() => {
    const savedFrom = sessionStorage.getItem("stats_fromDate");
    const savedTo = sessionStorage.getItem("stats_toDate");

    if (savedFrom) setFromDate(savedFrom);
    if (savedTo) setToDate(savedTo);
  }, []);

  useEffect(() => {
    loadStats(fromDate, toDate, bus.busCodes);
  }, []);

  return (
    <div className="p-4 lg:mb-40">
      <MenuToggleButton
        menuVisible={menuVisible}
        setMenuVisible={setMenuVisible}
      />
      <SideMenu menuVisible={menuVisible} count={18} />

      {/* FILTERS PANEL */}
      <FiltersPanel
        status={status}
        fromDate={fromDate}
        toDate={toDate}
        setFromDate={setFromDate}
        setToDate={setToDate}
        bus={bus}
        exportTools={exportTools}
        loadStats={loadStats}
      />

      {/* CHART SECTION */}
      <div
        id="chart-section"
        className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto"
      >
        {[
          {
            id: "trips",
            component: <TripsChart data={charts.trips} status={status} />,
          },
          {
            id: "revenue",
            component: <RevenueChart data={charts.revenue} status={status} />,
          },
          {
            id: "payment",
            component: (
              <PaymentTypeChart data={charts.paymentTypes} status={status} />
            ),
          },
          {
            id: "routes",
            component: (
              <TopRoutesChart data={charts.topRoutes} status={status} />
            ),
          },
          {
            id: "seats",
            component: (
              <SeatUtilizationChart data={charts.seats} status={status} />
            ),
          },
        ].map(({ id, component }) => (
          <div
            key={id}
            className={`relative cursor-pointer transition-all duration-300`}
            onClick={() => toggleFullscreen(id)}
          >
            {/* Normal view */}
            {component}

            {/* Fullscreen overlay */}
            {fullscreenChart === id && (
              <div
                className={`fixed inset-0 z-[9999]  ${
                  status.setting?.theme === "light" ? "bg-white" : "bg-black"
                } p-6 overflow-auto flex flex-col`}
                onClick={() => setFullscreenChart(null)} // click outside closes
              >
                <div className="flex justify-end">
                  <button
                    className="text-gray-600 hover:text-gray-900 text-2xl font-bold"
                    onClick={(e) => {
                      e.stopPropagation(); // prevent closing when clicking button
                      setFullscreenChart(null);
                    }}
                  >
                    ✕
                  </button>
                </div>
                <div className="flex-1">{component}</div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
