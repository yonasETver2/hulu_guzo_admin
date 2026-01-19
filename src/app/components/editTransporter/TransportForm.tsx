import React from "react";
import { useGlobalState } from "@/app/globalContext/GlobalState";
import { useTransportForm } from "./hooks/useTransportForm";
import { ImageUploader } from "./ImageUploader";
import { LocationPicker } from "./LocationPicker";

interface Props {
  session: any;
}

export default function TransportForm({ session }: Props) {
  const { status } = useGlobalState();
  const form = useTransportForm(session);

  return (
    <div className="mt-4">
      <p
        className={`fixed pt-12 ${
          status.setting?.theme === "light" ? "bg-white" : "bg-black"
        } w-full text-lg sm:text-2xl font-semibold text-center`}
      >
        {status.setting?.lang === "en"
          ? "Edit Transport Provider Information"
          : "የመጓጓዣ አቅራቢ መረጃ ይለውጡ"}
      </p>

      <div className="flex justify-center mt-[40px] ">
        <form
          onSubmit={form.handleSubmit}
          className="mt-25 space-y-3 w-full  md:h-[420px] md:w-[80%]  overflow-y-auto border border-gray-300 shadow-md rounded-md p-4"
        >
          <div>
            <div className="space-y-4 md:space-y-0 md:flex md:justify-between md:pb-3 ">
              {/**provider name */}
              <div className="md:w-[48%]">
                <label className="block mb-1 ">
                  {status.setting?.lang === "en"
                    ? "Transport provider name"
                    : "የመጓጓዣ አቅራቢ ስም"}
                </label>
                <input
                  value={form.transporterName}
                  placeholder={
                    status.setting?.lang === "en"
                      ? "Transport provider english name"
                      : "የመጓጓዣ አቅራቢ ስም እንግሊዘኛ"
                  }
                  onChange={(e) => form.setTransporterName(e.target.value)}
                  className="border border-gray-300 p-2 rounded-md w-full"
                />
                {form.errors.transporterName && (
                  <p className="text-red-500 text-sm">
                    {form.errors.transporterName}
                  </p>
                )}
              </div>

              {/**Provider name Amharic */}
              <div className="md:w-[48%]">
                <label className="block mb-1">
                  {status.setting?.lang === "en"
                    ? "Transport provider name amharic"
                    : "የመጓጓዣ አቅራቢ ስም አማርኛ"}
                </label>
                <input
                  value={form.transporterNameAmh}
                  placeholder={
                    status.setting?.lang === "en"
                      ? "Enter transport provider amharic name"
                      : "የመጓጓዣ አገልህሎት ሰጪ የአማርኛ ስም"
                  }
                  onChange={(e) => form.setTransporterNameAmh(e.target.value)}
                  className="border border-gray-300 p-2 rounded-md w-full"
                />
                {form.errors.transporterNameAmh && (
                  <p className="text-red-500 text-sm">
                    {form.errors.transporterNameAmh}
                  </p>
                )}
              </div>
            </div>

            {/**Logo image */}
            <div className="pt-4 pb-4 md:pt-2">
              <ImageUploader
                imagePreview={form.imagePreview}
                onChange={form.handleImageChange}
                error={form.errors.image}
                status={status}
              />
            </div>

            {/**Provider Main phone */}
            <div>
              <label className="block mb-1">
                {status.setting?.lang === "en"
                  ? "Provider phone"
                  : "የመጓጓዣ አቅራቢ ስልክ"}
              </label>
              <input
                value={form.transporterPhone}
                placeholder={
                  status.setting?.lang === "en"
                    ? "Enter phone number"
                    : "ስልክ ቁጥር ይመዝግቡ"
                }
                onChange={(e) => form.setTransporterPhone(e.target.value)}
                className="border border-gray-300 p-2 rounded-md w-full"
              />
              {form.errors.transporterPhone && (
                <p className="text-red-500 text-sm">
                  {form.errors.transporterPhone}
                </p>
              )}
            </div>

            {/**location picker */}
            <div>
              <LocationPicker
                latitude={form.latitude}
                longitude={form.longitude}
                setLatitude={form.setLatitude}
                setLongitude={form.setLongitude}
                onUseCurrent={form.getCurrentLocation}
                error={form.errors.location}
                lang={status.setting?.lang}
              />
            </div>

            {/**Submit button */}
            <button
              type="submit"
              disabled={form.submitting}
              className="w-full  mt-3 p-2 bg-[#5376f6] hover:bg-[#5376f6a0] rounded-md text-white cursor-pointer"
            >
              {form.submitting
                ? status.setting?.lang === "en"
                  ? "Submitting..."
                  : "እየተላከ..."
                : status.setting?.lang === "en"
                ? "Submit"
                : "ያስገቡ"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
