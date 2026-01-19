"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { signIn } from "next-auth/react";
import { LABELS } from "@/tools/languages";
import { useGlobalState } from "@/app/globalContext/GlobalState";
import { useRouter, useSearchParams } from "next/navigation";
import { useSeatsState } from "@/tools/SeatsGlobalState";

type Lang = "en" | "am";

export default function Login() {
  const router = useRouter();
  const { status } = useGlobalState();
  const lang: Lang = status.setting?.lang || "en"

  const { setTicketOptaind } = useSeatsState();
  const [identifier, setIdentifier] = useState(""); // email or username
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [passEyeOne, setPassEyeOne] = useState(false);
  const [inputTypeOne, setInputTypeOne] = useState("password");
  const [loading, setLoading] = useState(false);

  const searchParams = useSearchParams();
  const [userType, setUserType] = useState("user");
  const [task, setTask] = useState("regular");

  useEffect(() => {
    const paramUserType = searchParams.get("userType");
    const savedUserType =
      typeof window !== "undefined" ? localStorage.getItem("userType") : null;

    setUserType(paramUserType || savedUserType || "user");

    const paramTask = searchParams.get("task");
    const savedTask =
      typeof window !== "undefined" ? localStorage.getItem("task") : null;

    setTask(paramTask || savedTask || "regular");
  }, []);

  const providerID = searchParams.get("providerID") || 0;
  //alert("id " + providerID)

  // Save userType to localStorage whenever it changes
  useEffect(() => {
    if (userType) {
      localStorage.setItem("userType", userType);
    }
    if (task) {
      localStorage.setItem("task", task);
    }
  }, [userType, task]);

  const handelEyeOne = () => {
    setPassEyeOne((prev) => {
      setInputTypeOne(prev ? "password" : "text");
      return !prev;
    });
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (loading) return;

    if (!identifier || !password) {
      setError(LABELS.errReq[lang]);
      return;
    }

    setError("");
    setLoading(true);

    try {
      const res = await signIn("credentials", {
        redirect: false,
        email: identifier,
        password,
        userType,
      });

      if (res?.error) {
        setError("Invalid credentials or wrong user type");
      } else {
        if (userType === "admin" && task === "regular") {
          setTicketOptaind("Office");
          router.push("/components/service");
        } else if (userType === "supportive" && task === "regular") {
          setTicketOptaind("Condactor");
          router.push("/components/supportiv_home");
        } else if (userType === "admin" && task === "edit") {
          router.push(`/components/editTransporter?providerID=${providerID}`);
        }
      }
    } catch (err) {
      setError("Unexpected error occurred");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center mt-8">
      <div className="w-[300px] border border-gray-300 shadow-md rounded-md p-4 space-y-3">
        <p className="text-center font-bold text-xl">
          {LABELS.logIn[lang]}
        </p>

        <form onSubmit={handleSubmit}>
          <input
            id="identifier"
            className="block border border-gray-400 rounded-md w-full p-1 mb-3"
            type="text"
            placeholder={LABELS.userName[lang]}
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            aria-required="true"
          />

          <div className="flex justify-between border border-gray-400 rounded-md pr-1 w-full mb-3">
            <input
              id="password"
              className="w-full p-1 mr-1"
              type={inputTypeOne}
              placeholder={LABELS.passWord[lang]}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-required="true"
            />

            {/**passwored visbility */}
            <button
              type="button"
              onClick={handelEyeOne}
              className="flex items-center px-2"
              aria-label={passEyeOne ? "Hide password" : "Show password"}
            >
              <Image
                src={
                  !passEyeOne
                    ? status.setting?.theme === "light"
                      ? "/assets/icons/eye_slash_fill.svg"
                      : "/assets/icons/eye_slash_fill_white.svg"
                    : status.setting?.theme === "light"
                    ? "/assets/icons/eye_fill.svg"
                    : "/assets/icons/eye_fill_white.svg"
                }
                alt="Toggle password visibility"
                width={16}
                height={16}
              />
            </button>
          </div>
          {/**request credential */}
          <p className="mb-3 text-center">
            {" "}
            {status.setting?.lang === "en" ? "If no account" : "አካውንት ከሌለ"}
            <span className="font-bold text-[#5376f6] hover:text-[#5376f6a8] cursor-pointer">
              {status.setting?.lang === "en" ? "Request" : "ይጠይቁ"}
            </span>
          </p>

          {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className={`bg-[#5376f6] w-full rounded-md p-1 text-white cursor-pointer hover:bg-[#5376f6a0] ${
              loading ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {loading
              ? status.setting?.lang === "en"
                ? "Logging in..."
                : "እየገባ ነው..."
              : LABELS.logIn[lang]}
          </button>
        </form>
      </div>
    </div>
  );
}
