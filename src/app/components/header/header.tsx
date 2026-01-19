"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import User_info from "./user_info";
import { useGlobalState } from "@/app/globalContext/GlobalState";
import styles from "./header.module.css";
import { HandleThemeChange } from "../../../tools/handleThemeChange";
import { HandleLanguageChange } from "../../../tools/handleLanguageChange";
import { LABELS } from "../../../tools/languages";
import { useSession, signOut } from "next-auth/react";

type Lang = "en" | "am";

interface Provider {
  logo?: string | null;
  name?: string;
  // add other fields if needed
}

export default function Header() {
  const [mode, setMode] = useState(true);
  const { userVisibility, setUserVisibility, status, setStatus } =
    useGlobalState();
  const [providers, setProviders] = useState<Provider[]>([]);

  const { data: session } = useSession(); // ✅ Get login session info
  const isLoggedIn = !!session?.user; // ✅ True if user is logged in
  const lang: Lang = (status.setting?.lang as Lang) || "en";

  useEffect(() => {
    const fetchProviders = async () => {
      try {
        const res = await fetch("/api/transporters");
        const data = await res.json();
        if (data.success) {
          setProviders(data.data);
        }
      } catch (err) {
        console.error("Error fetching providers:", err);
      }
    };
    fetchProviders();
  }, []);

  const handel_visibility = () => {
    setUserVisibility(!userVisibility);
  };

  const change_mode = () => {
    setMode(!mode);
    changeTheme();
  };

  const change_lang = () => {
    changeLanguage();
  };

  /** Change theme */
  const changeTheme = () => {
    if (status.setting.theme === "light") {
      HandleThemeChange(setStatus, "dark");
    } else {
      HandleThemeChange(setStatus, "light");
    }
  };

  /** Change language */
  const changeLanguage = () => {
    if (status.setting.lang === "am") {
      HandleLanguageChange(setStatus, "en");
    } else {
      HandleLanguageChange(setStatus, "am");
    }
  };

  /** Alert for non-logged users */
  const handleProtectedClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    alert("Please log in to access this section.");
  };

  return (
    <>
      <div
        className={`fixed top-0 left-0 w-full ${
          status.setting?.theme === "light" ? "bg-[#6ea5bf]" : "bg-gray-800"
        } py-2 shadow-md z-50`}
      >
        <div className="flex justify-between mx-2">
          {/* Left header bar */}
          <div className="flex space-x-4 justify-center items-center">
            <Image
              className="border hover:border-amber-300 rounded-[24px] cursor-pointer"
              src="/assets/icons/logo.png"
              alt="logo"
              width={48}
              height={48}
            />
            <div className="flex space-x-2 sm:space-x-4 text-white">
              {/* Always visible */}
              <button
                onClick={async () => {
                  await signOut({ redirect: false }); // Logs out without redirecting immediately
                  window.location.href = "/"; // Then redirect manually to home
                }}
                className="hover:text-amber-300 cursor-pointer"
              >
                {LABELS.home[lang]}
              </button>

              {/* Conditional: Service + About only for logged-in users */}
              {isLoggedIn ? (
                <>
                  {/* Show "Service" only if user type is NOT supportive */}
                  {session?.user?.user_type !== "supportive" && (
                    <Link
                      className="hover:text-amber-300"
                      href="/components/service/"
                    >
                      {LABELS.service[lang]}
                    </Link>
                  )}
                  <Link
                    className="hover:text-amber-300"
                    href="/components/about/"
                  >
                    {LABELS.about[lang]}
                  </Link>
                </>
              ) : (
                <>
                  <button
                    onClick={handleProtectedClick}
                    className="opacity-70 cursor-not-allowed hover:text-amber-300"
                  >
                    {LABELS.service[lang]}
                  </button>
                  <button
                    onClick={handleProtectedClick}
                    className="opacity-70 cursor-not-allowed hover:text-amber-300"
                  >
                    {LABELS.about[lang]}
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Right header bar */}
          <div className="flex space-x-4 justify-center items-center">
            <Image
              onClick={change_lang}
              className={`border hover:border-amber-300 cursor-pointer ${styles.vsfmd} ${styles.vsfsm}`}
              src={
                status.setting.lang === "en"
                  ? "/assets/icons/lang_eng.png"
                  : "/assets/icons/lang_amh.png"
              }
              alt="language"
              width={48}
              height={20}
            />
            <Image
              onClick={change_mode}
              className={`border hover:border-amber-300 cursor-pointer rounded-[10px] ${styles.vsfmd} ${styles.vsfsm}`}
              src={
                status.setting.theme === "light"
                  ? "/assets/icons/day_mode.png"
                  : "/assets/icons/night_mode.png"
              }
              alt="mode"
              width={48}
              height={20}
            />

            <div
              onClick={handel_visibility}
              className="w-9 h-9 rounded-full overflow-hidden border bg-amber-500 cursor-pointer hover:border-amber-300"
            >
              <Image
                src={
                  providers.length > 0 && providers[0].logo
                    ? providers[0].logo
                    : "/assets/images/person.png"
                }
                alt="person"
                width={36}
                height={36}
                className="object-cover w-full h-full"
              />
            </div>
          </div>

          {/* User information popup */}
          {userVisibility && (
            <>
              {/* Transparent overlay to detect clicks outside */}
              <div
                className="fixed inset-0 z-40"
                onClick={() => setUserVisibility(false)}
              />
              <div className="absolute z-50 top-[80px] right-0 mr-4 pointer-events-auto">
                <User_info
                  providerLogo={providers[0]?.logo || null}
                  providerName={providers[0]?.name || ""}
                />
              </div>
            </>
          )}
        </div>
      </div>

      {/* Spacer to avoid header overlap */}
      <div className="h-[72px]" />
    </>
  );
}
