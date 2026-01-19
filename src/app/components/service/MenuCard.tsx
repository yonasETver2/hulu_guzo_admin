
// ===============================
// components/service/MenuCard.tsx
// ===============================
import Link from "next/link";
import Image from "next/image";
import React from "react";

interface MenuCardProps {
  id: number;
  label: string;
  href: string;
  imgUrl: string;
  textColor?: string;
}

export default function MenuCard({ id, label, href, imgUrl, textColor }: MenuCardProps) {
  return (
    <Link key={id} href={href} target={id === 17 ? "_blank" : "_parent"}>
      <div className="relative w-full h-40 rounded-lg overflow-hidden shadow-lg cursor-pointer group border">
        <Image
          src={imgUrl}
          alt={label}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300 blur-xs"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <p className={`text-lg sm:text-xl font-semibold text-center ${textColor || "text-white"}`}>
            {label}
          </p>
        </div>
      </div>
    </Link>
  );
}

