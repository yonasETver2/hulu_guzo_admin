"use client";
import React from "react";
import PassengerP from "./PassengerP";
import { Suspense } from "react";

export const dynamic = "force-dynamic";

export default function Passenger() {
  return (
    <Suspense fallback={<p>Loading passenger info...</p>}>
      <PassengerP />;
    </Suspense>
  );
}
