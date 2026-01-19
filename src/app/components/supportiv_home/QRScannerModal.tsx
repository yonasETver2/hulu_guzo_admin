// ---------------------------
// components/supportive/QRScannerModal.tsx
// ---------------------------
import React, { useEffect, useRef } from "react";
import QrScanner from "qr-scanner";

type Props = {
  onScan: (data: string | null) => void;
  onClose: () => void;
  theme?: string;
  lang?: string;
};

export default function QRScannerModal({ onScan, onClose }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const scannerRef = useRef<any>(null);

  useEffect(() => {
    let mounted = true;

    const startScanner = async () => {
      try {
        if (!videoRef.current) return;
        scannerRef.current = new QrScanner(
          videoRef.current,
          (result: any) => {
            onScan(result?.data ?? null);
          },
          { highlightScanRegion: true, highlightCodeOutline: true }
        );
        await scannerRef.current.start();
      } catch (err: any) {
        console.error("Camera access failed:", err);
        if (err.name === "NotAllowedError") {
          alert("Camera permission denied. Please allow it in your browser.");
        } else if (err.name === "NotReadableError") {
          alert(
            "Camera already in use or unavailable. Try closing other tabs or apps."
          );
        } else {
          alert("Unexpected camera error: " + err?.message);
        }
      }
    };

    if (mounted) startScanner();

    return () => {
      mounted = false;
      if (scannerRef.current) scannerRef.current.stop();
    };
  }, [onScan]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white dark:bg-gray-800 rounded p-4 w-[90%] max-w-lg">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-bold">Scan QR</h3>
          <button
            onClick={onClose}
            className="px-2 py-1 bg-red-500 text-white rounded"
          >
            Close
          </button>
        </div>
        <video id="qr-video" ref={videoRef} className="w-full rounded" />
      </div>
    </div>
  );
}
