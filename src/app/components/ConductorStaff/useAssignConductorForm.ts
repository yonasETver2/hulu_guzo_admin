"use client";

import { useState, ChangeEvent } from "react";

export default function useAssignConductorForm() {
  const [form, setForm] = useState({
    supportive_id: null as number | null,
    email_adress: "",
    user_name: "",
    usr_password: "",
    confirm_password: "",
    user_type: "supportive",
  });

  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  // ✅ Add proper typing to the event
  const handleChange = (e: ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submitForm = async () => {
    if (!form.supportive_id)
      return { type: "error", text: "Please select a staff member first" };

    if (form.usr_password !== form.confirm_password)
      return { type: "error", text: "Passwords do not match" };

    setLoading(true);

    try {
      const res = await fetch("/api/officeUser", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      return {
        type: res.ok ? "success" : "error",
        text: data.message,
      };
    } catch {
      return { type: "error", text: "Server error. Try again later." };
    } finally {
      setLoading(false);
    }
  };

  return {
    form,
    setForm,
    handleChange,
    message,
    setMessage,
    loading,
    submitForm,
  };
}
