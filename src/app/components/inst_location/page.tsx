"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./location.module.css";
import { useGlobalState } from "@/app/globalContext/GlobalState";

interface NavigateToInstProps {
  sourceCity: string;
  destinationCity: string;
}


export default function NavigateToInst({ sourceCity, destinationCity }: NavigateToInstProps) {
  const { status } = useGlobalState();
  const [userLocation, setUserLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [carToggel, setCarToggle] = useState(false);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setLoading(false);
      },
      (err) => {
        console.error(err);
        setError("Unable to retrieve your location.");
        setLoading(false);
      }
    );
  }, []);

  const handel_car = () => {
    setCarToggle(!carToggel);
  };

  const mapUrl = userLocation
    ? `https://www.google.com/maps/embed/v1/directions?key=YOUR_GOOGLE_MAPS_API_KEY&origin=${
        userLocation.lat
      },${userLocation.lng}&destination=${encodeURIComponent(
        destinationCity
      )}&mode=driving`
    : "";

  return (
    <>
      {/* Full page height */}
      <div
        className={`flex flex-col md:h-[370px] ${
          status.setting?.theme === "light" ? "bg-gray-50 " : "bg-gray-500"
        }`}
      >
        {/* Sticky Header */}
        <div
          className={`fixed top-15 left-0 w-full z-40 ${
            status.setting?.theme === "light" ? "bg-gray-50 " : "bg-gray-600"
          } px-4 md:px-8 py-2 shadow-sm`}
        >
          <div className="flex justify-between w-full">
            <div className="flex justify-center space-x-4">
              <Image
                onMouseEnter={handel_car}
                onMouseLeave={handel_car}
                className="cursor-pointer"
                src={
                  status.setting?.theme === "light"
                    ? "/assets/icons/bus.svg"
                    : "/assets/icons/bus_white.svg"
                }
                alt="car"
                width={24}
                height={24}
              />
            </div>
            <div className="bg-[#5376f6] hover:bg-[#5376f6a0] flex justify-center items-center w-[24px] h-[24px] cursor-pointer border-0 rounded-full">
              <Link href="/pages/call">
                <Image
                  src="/assets/icons/phone.svg"
                  alt="phone"
                  width={15}
                  height={15}
                />
              </Link>
            </div>
          </div>
          {/* Title and Route Info */}
          <div className="text-center mt-2">
            <h1 className="text-md font-bold">
              {sourceCity} <span>&#10145;</span> {destinationCity}
            </h1>
            <div className="flex justify-center items-center space-x-2 mt-1">
              <p>2{status.setting?.lang === "en" ? "h" : "ሰ"}</p>
              <Image
                src="/assets/icons/road.svg"
                alt="road"
                width={40}
                height={10}
              />
              <p>10{status.setting?.lang === "en" ? "km" : "ኪሜ"}</p>
            </div>
          </div>
        </div>

        {/* Error / Loading */}
        <div className="px-4 mt-4">
          {loading && (
            <p className="text-[#5376f6]">Fetching your location...</p>
          )}
          {error && <p className="text-red-500 font-medium">{error}</p>}
        </div>

        {/* Scrollable Map Section */}
        <div
          className={`flex-1 overflow-auto px-4 pb-4 ${styles.scrollbar_hide}`}
        >
          {!loading && !error && userLocation && (
            <div
              className={`w-full max-w-4xl mx-auto md:mb-35 h-[350px] shadow-lg rounded-lg overflow-hidden`}
            >
              <iframe
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src={mapUrl}
              ></iframe>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
