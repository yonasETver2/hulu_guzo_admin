"use client";

import React, { useEffect, useState } from "react";
import { useGlobalState } from "@/app/globalContext/GlobalState";
import useUserMenu from "@/app/components/commonHooks/menu/useUserMenu";
import MenuToggleButton from "@/app/components/commonHooks/menu/MenuToggleButton";
import SideMenu from "@/app/components/commonHooks/menu/SideMenu";
import PasswordField from "./PasswordField";
import UserDropdown from "./UserDropdown";
import useAssignConductorForm from "./useAssignConductorForm";

export default function AssignConductor() {
  const { status } = useGlobalState();
  const theme = status.setting?.theme;
  const lang = status.setting?.lang;
  const { menuVisible, setMenuVisible } = useUserMenu();

  const {
    form,
    setForm,
    handleChange,
    message,
    setMessage,
    loading,
    submitForm,
  } = useAssignConductorForm();

  const [users, setUsers] = useState<any[]>([]);
  const [selectedUser, setSelectedUser] = useState<number | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    async function loadUsers() {
      try {
        const res = await fetch("/api/getSupportiveStaffName");
const data = await res.json();
if (data.success) setUsers(data.data);
      } catch {}
    }
    loadUsers();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = await submitForm();
    setMessage(result);
  };

  return (
    <div>
      <MenuToggleButton
        menuVisible={menuVisible}
        setMenuVisible={setMenuVisible}
      />
      <SideMenu menuVisible={menuVisible} count={14} />

      {/* Top Title */}
      <div
        className={`fixed top-0 left-0 w-full flex justify-center z-40 pt-27 pb-4 ${
          theme === "light" ? "bg-white" : "bg-black"
        }`}
      >
        <p className="text-lg sm:text-2xl font-semibold">
          {lang === "en"
            ? "Register Bus Conductor Credentials"
            : "የአውቶብስ ረዳት መለያ ይመዝግቡ"}
        </p>
      </div>

      <div
        className={`max-w-md mx-auto mt-20 p-6 ${
          theme === "light" ? "bg-gray-50" : "bg-gray-700"
        } shadow rounded`}
      >
        {/* Messages */}
        {message.text && (
          <p
            className={`mb-4 p-2 rounded text-white ${
              message.type === "success" ? "bg-green-500" : "bg-red-500"
            }`}
          >
            {message.text}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* User Dropdown */}
          <UserDropdown
            users={users}
            selectedUser={selectedUser}
            setSelectedUser={setSelectedUser}
            form={form}
            setForm={setForm}
            open={open}
            setOpen={setOpen}
            theme={theme}
            lang={lang}
          />

          {/* Email */}
          <input
            type="text"
            name="email_adress"
            placeholder={lang === "en" ? "Email" : "ኢሜል"}
            value={form.email_adress}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />

          {/* Username */}
          <input
            type="text"
            name="user_name"
            placeholder={lang === "en" ? "Username" : "የተጠቃሚ ስም"}
            value={form.user_name}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />

          {/* Password Fields */}
          <PasswordField
            name="usr_password"
            placeholder={lang === "en" ? "Password" : "የይለፍ ቃል"}
            value={form.usr_password}
            onChange={handleChange}
            theme={theme}
          />

          <PasswordField
            name="confirm_password"
            placeholder={lang === "en" ? "Confirm Password" : "የይለፍ ቃል ያረጋግጡ"}
            value={form.confirm_password}
            onChange={handleChange}
            theme={theme}
          />

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#5376f6] text-white p-2 rounded hover:bg-[#5376f6d7] cursor-pointer"
          >
            {loading
              ? lang === "en"
                ? "Creating..."
                : "በመፍጠር ላይ..."
              : lang === "en"
                ? "Create User"
                : "ተጠቃሚ ይፍጠሩ"}
          </button>
        </form>
      </div>
    </div>
  );
}
