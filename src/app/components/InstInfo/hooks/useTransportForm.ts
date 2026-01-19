import { useState } from "react";
import { validateTransporter } from "../utils/instInfoValidation";
import { CONST } from "../../../../tools/constants";

export function useTransportForm(session: any) {
  const [transporterName, setTransporterName] = useState("");
  const [transporterNameAmh, setTransporterNameAmh] = useState("");
  const [transporterPhone, setTransporterPhone] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const transporterID = CONST.transporterID.id;

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setImageFile(file);
    setImagePreview(file ? URL.createObjectURL(file) : null);
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported in your browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLatitude(pos.coords.latitude.toString());
        setLongitude(pos.coords.longitude.toString());
      },
      (err) => {
        alert("Could not get location: " + err.message);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { valid, errors } = validateTransporter({
      transporterName,
      transporterNameAmh,
      transporterPhone,
      imageFile,
      latitude,
      longitude,
      lang: session?.user?.lang || "en",
    });

    setErrors(errors);
    if (!valid) return;

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("transporterID", String(transporterID));
      formData.append("transporterName", transporterName);
      formData.append("transporterNameAmh", transporterNameAmh);
      formData.append("transporterPhone", transporterPhone);
      if (imageFile) formData.append("image", imageFile as Blob);
      formData.append("latitude", latitude);
      formData.append("longitude", longitude);

      const res = await fetch("/api/addTransport", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (!data.success) {
        alert(data.error || data.message || "Server error");
      } else {
        alert(data.message || "Saved");
        // reset form
        setTransporterName("");
        setTransporterNameAmh("");
        setTransporterPhone("");
        setImageFile(null);
        setImagePreview(null);
        setLatitude("");
        setLongitude("");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  return {
    transporterName,
    setTransporterName,
    transporterNameAmh,
    setTransporterNameAmh,
    transporterPhone,
    setTransporterPhone,
    imageFile,
    imagePreview,
    handleImageChange,
    latitude,
    longitude,
    setLatitude,
    setLongitude,
    getCurrentLocation,
    handleSubmit,
    errors,
    submitting,
  };
}
