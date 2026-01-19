"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

// ✅ Define type for ticket
export type TicketOptaindType = "Office" | "Condactor" | "Online" | "";

// ✅ Define context type
interface SeatsContextType {
  passengersData: { firstTrip: any[]; roundTrip: any[] };
  passengerCount: { firstTrip: number; roundTrip: number };
  seatsData: { firstTrip: Set<any>; roundTrip: Set<any> };
  updatePassengers: (trip: "firstTrip" | "roundTrip", data: any[]) => void;
  updatePassengerCount: (trip: "firstTrip" | "roundTrip", count: number) => void;
  updateSeats: (trip: "firstTrip" | "roundTrip", seatSet: Set<any>) => void;
  ticketOptaind: TicketOptaindType;
  setTicketOptaind: React.Dispatch<React.SetStateAction<TicketOptaindType>>;
}

const SeatsContext = createContext<SeatsContextType | undefined>(undefined);

interface SeatsStateProviderProps {
  children: ReactNode;
}

export function SeatsStateProvider({ children }: SeatsStateProviderProps) {
  const [passengersData, setPassengersData] = useState({
    firstTrip: [] as any[],
    roundTrip: [] as any[],
  });

  const [passengerCount, setPassengerCount] = useState({
    firstTrip: 0,
    roundTrip: 0,
  });

  const [seatsData, setSeatsData] = useState({
    firstTrip: new Set<any>(),
    roundTrip: new Set<any>(),
  });

  const updatePassengers = (trip: "firstTrip" | "roundTrip", data: any[]) => {
    setPassengersData((prev) => ({ ...prev, [trip]: data }));
  };

  const updatePassengerCount = (trip: "firstTrip" | "roundTrip", count: number) => {
    setPassengerCount((prev) => ({ ...prev, [trip]: count }));
  };

  const updateSeats = (trip: "firstTrip" | "roundTrip", seatSet: Set<any>) => {
    setSeatsData((prev) => ({ ...prev, [trip]: new Set(seatSet) }));
  };

  // ✅ Initialize from sessionStorage if exists
  const [ticketOptaind, setTicketOptaind] = useState<TicketOptaindType>(() => {
    if (typeof window !== "undefined") {
      return (sessionStorage.getItem("ticketOptaind") as TicketOptaindType) || "";
    }
    return "";
  });

  // ✅ Sync with sessionStorage whenever it changes
  useEffect(() => {
    if (ticketOptaind) {
      sessionStorage.setItem("ticketOptaind", ticketOptaind);
    } else {
      sessionStorage.removeItem("ticketOptaind");
    }
  }, [ticketOptaind]);

  return (
    <SeatsContext.Provider
      value={{
        passengersData,
        passengerCount,
        updatePassengers,
        updatePassengerCount,
        seatsData,
        updateSeats,
        ticketOptaind,
        setTicketOptaind,
      }}
    >
      {children}
    </SeatsContext.Provider>
  );
}

export const useSeatsState = (): SeatsContextType => {
  const context = useContext(SeatsContext);
  if (!context) {
    throw new Error("useSeatsState must be used inside SeatsStateProvider");
  }
  return context;
};
