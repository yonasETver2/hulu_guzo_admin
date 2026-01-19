"use client";

import { SessionProvider } from "next-auth/react";
import { GlobalStateProvider } from "@/app/globalContext/GlobalState";
import { SeatsStateProvider } from "@/tools/SeatsGlobalState";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <GlobalStateProvider>
        <SeatsStateProvider>{children}</SeatsStateProvider>
      </GlobalStateProvider>
    </SessionProvider>
  );
}
