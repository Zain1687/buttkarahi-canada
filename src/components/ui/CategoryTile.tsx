"use client";
import React from "react";
import { motion } from "framer-motion";
import Image, { StaticImageData } from "next/image";
import clsx from "clsx";
import Link from "next/link";
import useMenuTabsStore from "../../stores/useMenuTabsStore";

type Props = {
  imgSrc: StaticImageData;
  title: string;
  width?: number;
  height?: number;
  span?: number;
  bgColor?: string;
  textColor?: string;
  tabId: number;
};

export default function CategoryTile({
  imgSrc,
  title,
  width = 384,
  height = 256,
  span = 1,
  bgColor = "bg-primary-400",
  textColor = "text-white",
  tabId,
}: Props) {
  const { setTab } = useMenuTabsStore();

  return (
    <Link href="/new-menu" passHref>
      <motion.div
        onClick={() => setTab(tabId)}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        whileTap={{ scale: 0.95 }}
        className={clsx(
          "relative overflow-hidden rounded-lg shadow-lg transition-transform duration-500",
          bgColor,
          span === 2 ? "col-span-2 row-span-2" : "col-span-1 row-span-1",
          "sm:w-full sm:h-auto" // Full width on smaller screens
        )}
      >
        {/* Background SVG Decoration */}
        <svg
          className="absolute bottom-0 left-0 mb-4"
          viewBox="0 0 375 283"
          fill="none"
          style={{ transform: "scale(1.5)", opacity: 0.1 }}
        >
          <rect
            x="159.52"
            y="175"
            width="152"
            height="152"
            rx="8"
            transform="rotate(-45 159.52 175)"
            fill="white"
          />
          <rect
            y="107.48"
            width="152"
            height="152"
            rx="8"
            transform="rotate(-45 0 107.48)"
            fill="white"
          />
        </svg>

        {/* Image and Overlay */}
        <motion.div
          className="relative flex items-center justify-center p-2 sm:p-1" // Reduced padding for a tighter look
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <div
            className="absolute bottom-0 left-0 w-32 h-32 ml-3 -mb-16"
            style={{
              background: "radial-gradient(black, transparent 60%)",
              transform: "rotate3d(0, 0, 1, 20deg) scale3d(1, 0.6, 1)",
              opacity: 0.2,
            }}
          ></div>
          <Image
            className="relative object-cover transition-transform duration-500"
            src={imgSrc}
            width={width}
            height={height}
            priority
            alt={title}
          />
        </motion.div>
        <div
          className={clsx(
            "relative px-2 py-3 text-center sm:px-1 sm:py-2",
            textColor
          )}
        >
          <div className="text-base font-medium ">{title}</div>
        </div>
      </motion.div>
    </Link>
  );
}
