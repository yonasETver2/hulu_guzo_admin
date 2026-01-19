"use client";
import React from "react";
import LiveGp from "./LiveGp";
import { Suspense } from "react";

export const dynamic = "force-dynamic";

export default function LiveGps() {
  return (
    <Suspense fallback={<p>Loading live GPS...</p>}>
      <LiveGp />
    </Suspense>
  );
}
