import React from "react";

interface Props {
  imagePreview: string | null;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  label?: string;
  status?: any
}

export function ImageUploader({ imagePreview, onChange, error, label, status }: Props) {
  return (
    <div>
      <label
        htmlFor="fileUpload"
        className="flex items-center justify-center w-full px-4 py-2 bg-[#5376f6] hover:bg-[#5376f6a0] text-white rounded-md cursor-pointer"
      >
        📷 {label || status.setting?.lang === "en" ? "Select logo Image" : "የሎጎ ምስል ይምረጡ"}
      </label>

      <input
        id="fileUpload"
        type="file"
        accept="image/*"
        onChange={onChange}
        className="hidden"
      />

      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}

      {imagePreview && (
        <div className="mt-2 flex justify-center">
          {/* Use plain <img> for object URLs (reliable) */}
          <img
            src={imagePreview}
            alt="Preview"
            width={100}
            height={100}
            className="rounded-md border object-cover"
          />
        </div>
      )}
    </div>
  );
}
