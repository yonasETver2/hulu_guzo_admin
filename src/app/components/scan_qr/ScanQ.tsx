"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useGlobalState } from "@/app/globalContext/GlobalState";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";

function ScanQ() {
  const { status } = useGlobalState();
  const [isQr, setIsQr] = useState(false);
  const [qrData, setQrData] = useState<any>(null);
  const searchParams = useSearchParams();
  const router = useRouter();

  /** ✅ Load transferred data from URL query */
  useEffect(() => {
    const dataParam = searchParams.get("data");
    if (dataParam) {
      try {
        const decoded = JSON.parse(decodeURIComponent(dataParam));
        setQrData(decoded);
      } catch (err) {
        console.error("Failed to parse QR data:", err);
      }
    }
  }, [searchParams]);

  const handleQr = () => setIsQr(!isQr);

  /** 🕒 Loading state */
  if (!qrData) {
    return (
      <div className="flex justify-center mt-10 text-gray-500">
        {status.setting?.lang === "en"
          ? "Loading QR data..."
          : "የኪው ኮድ መረጃ በመጫን ላይ..."}
      </div>
    );
  }

  const ticket = qrData?.data?.[0]; // ✅ Extract single ticket

  const goBackToQr = () => {
    sessionStorage.removeItem("qrData");
    router.push("/pages/supportiv_home");
  };

  return (
    <div className="flex justify-center mt-5">
      <div
        className={`p-4 rounded-md ${
          status.setting?.theme === "light" ? "bg-gray-100" : "bg-gray-700"
        }`}
      >
        {/* QR Icon */}
        <div className="pb-4 cursor-pointer">
          <div className="flex justify-between">
            <Image
              onMouseEnter={handleQr}
              onMouseLeave={handleQr}
              onClick={goBackToQr}
              src={
                !isQr
                  ? status.setting?.theme === "light"
                    ? "/assets/icons/qr_guzo.svg"
                    : "/assets/icons/qr_guzo_white.svg"
                  : "/assets/icons/qr_guzo_hover.svg"
              }
              alt="qr"
              width={24}
              height={24}
            />

            <div>
              <p className="flex gap-x-2 justify-end">
                <span className="font-semibold">{ticket?.source_city}</span>
                <span className="text-gray-400">→</span>
                <span className="font-semibold">
                  {ticket?.destination_city}
                </span>
              </p>
            </div>
          </div>
          <p className="flex justify-end">{ticket?.full_name}</p>
        </div>

        {/* ✅ Display Transferred QR Ticket Info */}
        <div>
          <div className="flex space-x-2">
            <div>
              <p className="flex gap-x-2 justify-end">
                <span className="text-[#5376f6] font-semibold">
                  {ticket?.tiket_optained_at}
                </span>
              </p>
              <Image
                src={
                  status.setting?.theme === "light"
                    ? "/assets/icons/qr_code.svg"
                    : "/assets/icons/qr_code_white.svg"
                }
                alt="qr"
                width={24}
                height={24}
                className="w-[200px]"
              />

              <div className="text-sm">
                <p className="flex gap-x-2 justify-end">
                  <span className="text-[#5376f6] font-semibold">
                    {ticket?.tiket_number}
                  </span>
                </p>

                <div className="flex justify-end space-x-3">
                  <p>
                    {ticket?.date_departure &&
                      new Date(ticket.date_departure).toLocaleDateString(
                        "en-US",
                        {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        }
                      )}{" "}
                    {ticket?.departure_time &&
                      new Date(
                        `1970-01-01T${ticket.departure_time}`
                      ).toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                  </p>
                  <p className="text-[#5376f6]">{ticket?.travel_status}</p>
                </div>
              </div>
            </div>

            {/* Right-side icon */}
            <div>
              <Image
                src={
                  status.setting?.theme === "light"
                    ? "/assets/icons/seat.svg"
                    : "/assets/icons/seat_white.svg"
                }
                alt="seat"
                width={24}
                height={24}
              />
              <p>{ticket?.seat_number}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ScanQR() {
  return <ScanQ />;
}
