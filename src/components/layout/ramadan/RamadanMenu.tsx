"use client";
import React from "react";
import clsx from "clsx";
import { motion } from "framer-motion";
import { paddingBot, paddingTop } from "@/utils/props";
import Image from "next/image";
import IftarMenu from "@/public/ramadan/iftar-menu.jpg";
// import SeharMenu from "@/public/ramadan/IMG-20250302-WA0020.jpg";
import ZigzagSVG from "@/components/svg/ZigzagSVG";

type Props = {
  pb?: "md" | "xl";
  pt?: "md" | "xl";
};

const RamadanMenu = ({ pb = "md", pt = "md" }: Props) => {
  return (
    <section
      id="ramadanMenu"
      className={clsx(
        "bg-gradient-to-b from-neutral-800 to-neutral-900 relative",
        paddingTop[pt],
        paddingBot[pb],
      )}
    >
      <div id="menu" className="absolute -top-20"></div>
      <div className="container relative flex flex-col min-h-screen p-0 sm:p-6">
        <div className="max-w-screen-xl py-4 mx-auto">
          <h1 className="relative mb-4 text-3xl font-bold text-center font-brush text-primary-500 sm:text-6xl">
            Iftar – A Perfect Ramadan Feast!
          </h1>
          {/* <p className="text-lg text-center text-gray-300 sm:text-xl sm:text-left">
            Welcome to Butt Karahi’s Iftar & Sehar Menu! This Ramadan, indulge in
            the rich and authentic flavors of Pakistani cuisine as you gather
            with loved ones. Whether you’re breaking your fast at Iftar or
            preparing for a fulfilling Sehar, our carefully curated menu offers a
            perfect blend of taste, nutrition, and tradition.
          </p> */}
          <p className="text-lg text-center text-gray-300 sm:text-xl sm:text-left">
            Welcome to Butt Karahi’s Iftar Menu! This Ramadan, indulge in the
            rich and authentic flavors of Pakistani cuisine as you gather with
            loved ones. Whether you’re breaking your fast at Iftar, our
            carefully curated menu offers a perfect blend of taste, nutrition,
            and tradition.
          </p>
          {/* Image Section */}
          <h2 className="mt-8 mb-4 text-4xl font-bold text-center font-brush text-primary-500">
            Iftar Special Menu
          </h2>
          <ZigzagSVG />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center mx-auto mt-8 mb-8"
          >
            <div className="overflow-hidden transition-transform transform bg-white rounded-lg shadow-lg hover:scale-105">
              <Image
                className="object-cover w-full h-auto"
                src={IftarMenu}
                alt="Iftar Menu"
                priority
                placeholder="blur"
              />
            </div>
          </motion.div>

          {/* <h2 className="mt-8 mb-4 text-4xl font-bold text-center font-brush text-primary-500">
          Sehar Special Menu
          </h2>
          <ZigzagSVG />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center mx-auto mt-8 mb-8"
          >
            <div className="overflow-hidden transition-transform transform bg-white rounded-lg shadow-lg hover:scale-105">
              <Image
                className="object-cover w-full h-auto"
                src={SeharMenu}
                alt="Sehar Menu"
                priority
                placeholder="blur"
              />
            </div>
          </motion.div> */}
        </div>
      </div>
    </section>
  );
};

export default RamadanMenu;
