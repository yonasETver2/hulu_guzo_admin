
"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { useGlobalState } from "@/app/globalContext/GlobalState";

export default function CallSim() {
  const searchParams = useSearchParams();
  const { status } = useGlobalState();
  const phone = searchParams.get("phone") || "No phone";
  const name = searchParams.get("name") || "No name";

  const [calling, setCalling] = useState(false);
  const [speakerOn, setSpeakerOn] = useState(false);
  const ringtoneRef = useRef<HTMLAudioElement | null>(null);
  const router = useRouter();

  // Initialize ringtone audio
  useEffect(() => {
    ringtoneRef.current = new Audio("/assets/sounds/ringtone.mp3"); // add your ringtone file
    ringtoneRef.current.loop = true;
  }, []);

  // Play/stop ringtone when calling changes
  useEffect(() => {
    if (calling) {
      ringtoneRef.current?.play().catch(() => {
        console.log("Autoplay blocked, user interaction needed");
      });
    } else {
      ringtoneRef.current?.pause();
      ringtoneRef.current!.currentTime = 0;
    }
  }, [calling]);

  const handleCall = () => {
    setCalling(true);
    // Trigger real call on mobile
    window.location.href = `tel:${phone}`;
  };

  const handleHangUp = () => {
    setCalling(false);
    //router.push("/pages/live_gps");
    router.back();
  };

  return (
    <div className="flex justify-center mt-20">
      <div
        className={`w-[350px] border border-gray-200 shadow-md rounded-md p-4 bg-gray-50 ${
          status.setting?.theme === "light" ? "bg-gray-50" : "bg-gray-700"
        }`}
      >
        <div className="flex justify-end pb-6">
          <button
            onClick={handleHangUp}
            className="py-0.5 text-sm cursor-pointer bg-red-500 hover:bg-red-600 rounded-md px-2 text-white"
          >
            Cancel
          </button>
        </div>
        {/* Display phone and name */}
        <div className="flex justify-between items-center mb-6">
          <Image
            src="/assets/images/person_recive.svg"
            alt="person receive"
            width={48}
            height={48}
          />
          <div className="text-center">
            <p className="text-lg font-bold">{phone}</p>
            <p>{name}</p>
          </div>
          <Image
            src="/assets/images/person_call.svg"
            alt="person call"
            width={48}
            height={48}
          />
        </div>

        {/* Call status */}
        {calling ? (
          <div className="flex flex-col items-center space-y-4">
            <p className="text-blue-500 text-lg">📞 Calling...</p>
          </div>
        ) : (
          <p
            className={`text-center  ${
              status.setting?.theme === "light"
                ? "text-gray-600"
                : "text-gray-400"
            }`}
          >
            Press call to start
          </p>
        )}

        {/* Buttons */}
        <div className="flex justify-between mt-6">
          {/* Call button */}
          <button
            onClick={handleCall}
            className={`bg-[#5376f6] w-[60px] h-[60px] flex justify-center items-center rounded-full ${
              calling ? "opacity-50 cursor-not-allowed" : "hover:bg-[#5376f6a0]"
            }`}
            disabled={calling}
          >
            <Image
              src="/assets/icons/phone.svg"
              alt="phone"
              width={24}
              height={24}
            />
          </button>

          {/* Hang-up button */}
          <button
            onClick={handleHangUp}
            className={`bg-[#f85c39] w-[60px] h-[60px] flex justify-center items-center rounded-full hover:bg-[#f94b23be] ${
              !calling ? "opacity-50 cursor-not-allowed" : ""
            }`}
            disabled={!calling}
          >
            <Image
              src="/assets/icons/hang_up.svg"
              alt="hang up"
              width={24}
              height={24}
            />
          </button>
        </div>
      </div>
    </div>
  );
}


