"use client";

import React, { useState } from "react";
import { useGlobalState } from "@/app/globalContext/GlobalState";

import useUserMenu from "@/app/components/commonHooks/menu/useUserMenu";
import MenuToggleButton from "@/app/components/commonHooks/menu/MenuToggleButton";
import SideMenu from "@/app/components/commonHooks/menu/SideMenu";

import TitleBar from "./TitleBar";
import TextInput from "./TextInput";
import PasswordInput from "./PasswordInput";
import MessageBox from "./MessageBox";

export default function CreateOfficeUser() {
  const [form, setForm] = useState({
    email_adress: "",
    user_name: "",
    usr_password: "",
    confirm_password: "",
    user_type: "admin",
  });

  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  const { status } = useGlobalState();
  const { menuVisible, setMenuVisible } = useUserMenu();

  const [passVisible, setPassVisible] = useState(false);
  const [passTwoVisible, setPassTwoVisible] = useState(false);
  const [passType, setPassType] = useState("password");
  const [passTypeTwo, setPassTypeTwo] = useState("password");

  const handleChange = (e: any) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: "", text: "" });

    try {
      const res = await fetch("/api/officeUser", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      setMessage({
        type: res.ok ? "success" : "error",
        text: data.message || "Unexpected error",
      });
    } catch {
      setMessage({ type: "error", text: "Server error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <MenuToggleButton
        menuVisible={menuVisible}
        setMenuVisible={setMenuVisible}
      />
      <SideMenu menuVisible={menuVisible} count={15} />

      <TitleBar theme={status.setting?.theme} lang={status.setting?.lang} />

      <div
        className={`max-w-md mx-auto mt-20 p-6 ${
          status.setting?.theme === "light" ? "bg-gray-50" : "bg-gray-700"
        } shadow rounded`}
      >
        <MessageBox type={message.type} text={message.text} />

        <form onSubmit={handleSubmit} className="space-y-4">
          <TextInput
            name="email_adress"
            value={form.email_adress}
            onChange={handleChange}
            placeholder={status.setting?.lang === "en" ? "Email" : "ኢሜል"}
          />

          <TextInput
            name="user_name"
            value={form.user_name}
            onChange={handleChange}
            placeholder={
              status.setting?.lang === "en" ? "Username" : "የተጠቃሚ ስም"
            }
          />

          {/* Password One */}
          <PasswordInput
            name="usr_password"
            type={passType}
            value={form.usr_password}
            onChange={handleChange}
            placeholder={status.setting?.lang === "en" ? "Password" : "የይለፍ ቃል"}
            visible={passVisible}
            toggleVisible={() => {
              setPassVisible(!passVisible);
              setPassType(passVisible ? "password" : "text");
            }}
            theme={status.setting?.theme}
          />

          {/* Password Two */}
          <PasswordInput
            name="confirm_password"
            type={passTypeTwo}
            value={form.confirm_password}
            onChange={handleChange}
            placeholder={
              status.setting?.lang === "en"
                ? "confirm_password"
                : "የይለፍ ቃል ያረጋቅጡ"
            }
            visible={passTwoVisible}
            toggleVisible={() => {
              setPassTwoVisible(!passTwoVisible);
              setPassTypeTwo(passTwoVisible ? "password" : "text");
            }}
            theme={status.setting?.theme}
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#5376f6] text-white p-2 rounded hover:bg-[#5376f6d7] cursor-pointer"
          >
            {loading
              ? status.setting?.lang === "en"
                ? "Creating..."
                : "በመፍጠር ላይ..."
              : status.setting?.lang === "en"
                ? "Create User"
                : "ተጠቃሚ ይፍጠሩ"}
          </button>
        </form>
      </div>
    </div>
  );
}
