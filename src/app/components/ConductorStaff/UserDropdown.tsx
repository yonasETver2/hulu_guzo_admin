"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { Dispatch, SetStateAction } from "react";

interface FormType {
  supportive_id: number | null;
  email_adress: string;
  user_name: string;
  usr_password: string;
  confirm_password: string;
  user_type: string;
}

// ✅ Define props type
interface UserDropdownProps {
  users: {
    supportive_id: number;
    full_name_english: string;
    full_name_amh: string;
  }[];
  selectedUser: number | null;
  setSelectedUser: React.Dispatch<React.SetStateAction<number | null>>;
  form: FormType;
  setForm: React.Dispatch<React.SetStateAction<FormType>>;
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  theme?: string;
  lang?: string;
}

export default function UserDropdown({
  users,
  selectedUser,
  setSelectedUser,
  form,
  setForm,
  open,
  setOpen,
  theme,
  lang,
}: UserDropdownProps) {
  const handleSelect = (id: number) => {
    setSelectedUser(id);
    setForm({ ...form, supportive_id: id });
    setOpen(false);
  };

  return (
    <>
      {/* Selected Item */}
      <div
        onClick={() => setOpen(!open)}
        className={`flex justify-between items-center w-full p-2 border rounded cursor-pointer ${
          theme === "light" ? "bg-gray-100" : "bg-gray-600"
        }`}
      >
        <span>
          {selectedUser
            ? users.find((u) => u.supportive_id === selectedUser)
                ?.full_name_english
            : lang === "en"
            ? "Select User"
            : "ተጠቃሚ ይምረጡ"}
        </span>
        {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </div>

      {open && (
        <div
          className={`absolute z-10 -mt-1 w-auto border rounded shadow-2xl overflow-y-auto max-h-48 ${
            theme === "light" ? "bg-gray-100" : "bg-gray-700"
          }`}
        >
          {users.map((u) => (
            <div
              key={u.supportive_id}
              onClick={() => handleSelect(u.supportive_id)}
              className="p-2 cursor-pointer hover:bg-blue-500 hover:text-white"
            >
              {lang === "en" ? u.full_name_english : u.full_name_amh}
            </div>
          ))}
        </div>
      )}
    </>
  );
}
