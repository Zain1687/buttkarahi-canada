"use client";
import React from "react";
import clsx from "clsx";
import { motion } from "framer-motion"; // Import Framer Motion
import { paddingBot } from "@/utils/props";
import Image from "next/image";
import CateringMenuImage from "@/public/products/BuffetMeny.jpeg";

type Props = {
  pb?: "md" | "xl";
};

export default function CateringMenu({ pb = "md" }: Props) {
  return (
    <section
      id="Menu"
      className={clsx("bg-neutral-900 relative", paddingBot[pb])}
    >
      <div id="menu" className="absolute -top-20"></div>
      <div className="container container--xs">
        <div className="mx-auto">
          <h2 className="relative mb-8 text-4xl font-bold text-center font-brush text-primary-500">
            <span className="relative z-10">Buffet Menu</span>
          </h2>

          {/* Motion Wrapper for Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center"
          >
            <Image
              className="object-cover w-full h-auto mx-auto transition-all duration-300 rounded-lg cursor-pointer"
              src={CateringMenuImage}
              alt="Delicious Catering Dishes Menu"
              priority
              placeholder="blur"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
