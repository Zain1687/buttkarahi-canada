"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import fireIcon from "@/public/NewlogoButtkarahiRotate.jpeg"; // Replace with your icon path

interface RotatingTextWithIconProps {
  positionStyle?: React.CSSProperties;
}

const RotatingTextWithIcon: React.FC<RotatingTextWithIconProps> = ({
  positionStyle = {},
}) => {
  return (
    <div
      className={`relative items-center justify-center xl:flex hidden ${positionStyle}`}
      style={{
        width: "100%",
        height: "100%",
        maxWidth: "250px", // Adjust max-width
        maxHeight: "250px", // Adjust max-height
        position: "absolute", // Allow for positioning adjustments
        ...positionStyle, // Spread any custom styles passed in for dynamic positioning
      }}
    >
      <motion.svg
        width="100%"
        height="100%"
        viewBox="0 0 250 250"
        className="absolute"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
      >
        <path
          id="textPath"
          d="M125,125 m-100,0 a 100,100 0 1,1 200,0 a 100,100 0 1,1 -200,0"
          fill="none"
        />
        <text
          fontSize="20"
          fill="#FFD700"
          textAnchor="middle"
          letterSpacing="1"
        >
          <textPath href="#textPath" startOffset="15%">
            100% Halal Meat - Fresh Meat - 100% Halal Meat - Fresh Meat - 100%
            Halal Meat - Fresh Meat -100% Halal Meat - Fresh Meat -
          </textPath>
        </text>
      </motion.svg>

      <Image
        src={fireIcon}
        alt="Fire Icon"
        width={100} // Make width responsive
        height={100} // Make height responsive
        priority
        className="absolute inset-0 w-20 m-auto sm:w-24 md:w-28 lg:w-36"
      />
    </div>
  );
};

export default RotatingTextWithIcon;
