"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useAnimation } from "framer-motion";
import { useRouter } from "next/navigation";
import { useGlobalState } from "@/app/globalContext/GlobalState";

function HomeP() {
  const controls = useAnimation();
  const { status } = useGlobalState();
  const router = useRouter();

  const images = [
    "/assets/images/ad1.jpg",
    "/assets/images/ad2.jpg",
    "/assets/images/ad3.jpg",
    "/assets/images/ad4.jpg",
    "/assets/images/ad5.jpg",
    "/assets/images/ad6.jpg",
    "/assets/images/ad7.jpg",
    "/assets/images/ad8.jpg",
  ];

  const [direction, setDirection] = useState("left");
  const x = useRef(0);
  const hasMounted = useRef(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // ✅ Ensure Framer Motion animation only starts after mount
  useEffect(() => {
    hasMounted.current = true;

    const totalWidth = images.length * 320; // image + spacing
    const containerWidth = 768;

    const tick = () => {
      if (!hasMounted.current) return;

      if (direction === "left") {
        x.current -= 1;
        if (x.current <= -(totalWidth - containerWidth)) {
          setDirection("right");
        }
      } else {
        x.current += 1;
        if (x.current >= 0) {
          setDirection("left");
        }
      }

      // ✅ ensure DOM is ready
      requestAnimationFrame(() => {
        controls.start({
          x: x.current,
          transition: { ease: "linear", duration: 0.01 },
        });
      });
    };

    intervalRef.current = setInterval(tick, 10);

    return () => {
      hasMounted.current = false;
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [controls, images.length]); // ✅ Removed direction from dependency array

  /**handle navigation*/
  const handleNavigation = (userType: string) => {
    const task = "regular";
    router.push(`/components/login?userType=${userType}&task=${task}`);
  };

  return (
    <div className="p-4">
      {/* Option Buttons */}
      <div className="flex justify-center space-x-3">
        <div
          onClick={() => handleNavigation("supportive")}
          className={`p-3 ${
            status.setting?.theme === "light" ? "bg-white" : "bg-gray-500"
          } border-1 border-gray-300 rounded-full hover:bg-[#5376f6a0] cursor-pointer`}
        >
          <Image
            src={
              status.setting?.theme === "light"
                ? "/assets/images/supportive.svg"
                : "/assets/images/supportive_white.svg"
            }
            alt="supportive"
            width={40}
            height={40}
          />
        </div>

        <div className="border-l-4 border-gray-300 my-4"></div>

        <div
          onClick={() => handleNavigation("admin")}
          className={`p-3 ${
            status.setting?.theme === "light" ? "bg-white" : "bg-gray-500"
          } border-1 border-gray-300 rounded-full hover:bg-[#5376f6a0] cursor-pointer`}
        >
          <Image
            src={
              status.setting?.theme === "light"
                ? "/assets/images/addmin.svg"
                : "/assets/images/addmin_white.svg"
            }
            alt="admin"
            width={40}
            height={40}
          />
        </div>
      </div>

      {/* Decorative circles */}
      <div className="flex justify-center">
        <Image
          src="/assets/images/three_circle.png"
          alt="decorative circles"
          width={40}
          height={40}
        />
      </div>

      {/* Scrolling Ads */}
      <div className="mt-8 overflow-hidden w-full max-w-screen-md mx-auto">
        <motion.div
          className="flex space-x-4"
          animate={controls}
          style={{ x: 0 }}
        >
          {[...images, ...images].map((src, index) => (
            <motion.div
              key={index}
              className="min-w-[300px] h-[180px] flex-shrink-0 rounded-lg overflow-hidden shadow-md"
            >
              <Image
                src={src}
                alt={`ad-${index}`}
                width={300}
                height={180}
                className="object-cover w-full h-full"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return <HomeP />;
}
