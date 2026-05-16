"use client";
import React from "react";
import clsx from "clsx";
import { motion } from "framer-motion";
import { paddingBot, paddingTop } from "@/utils/props";
import Image from "next/image";
import TrayMenu from "@/public/products/newiamge.jpeg";

type Props = {
  pb?: "md" | "xl";
  pt?: "md" | "xl";
};

const PartyOrder = ({ pb = "md", pt = "md" }: Props) => {
  return (
    <section
      id="PartyMenu"
      className={clsx(
        "bg-neutral-900 relative",
        paddingTop[pt],
        paddingBot[pb],
      )}
    >
      <div id="menu" className="absolute -top-20"></div>
      <div className="container relative flex flex-col min-h-screen p-0 sm:p-6">
        <div className="max-w-screen-xl py-4 mx-auto">
          <h1 className="relative mb-4 text-3xl font-bold text-center font-brush text-neutral-900 sm:text-5xl">
            <span className="relative z-10 text-primary-500">
              Party Order – Bring Authentic Pakistani Cuisine to Your
              Celebrations!
            </span>
          </h1>
          <p className="text-sm text-center sm:text-base sm:text-left">
            Welcome to Butt Karahi’s Party Order page! Are you ready to elevate
            your next gathering with the vibrant flavors of authentic Pakistani
            cuisine? Whether it’s a birthday bash, corporate event, or festive
            celebration, our carefully crafted catering menu is here to delight
            your guests and create unforgettable culinary experiences.
          </p>

          {/* Image Section */}
          <h2 className="mt-8 mb-4 text-3xl font-bold text-center font-brush text-neutral-900">
            <span className="z-10 text-primary-500">Tray Menu</span>
          </h2>
          <div className="flex items-center justify-center mx-2 mt-4 sm:mx-4 sm:mt-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-center"
            >
              <Image
                className="object-cover w-full h-auto mx-auto transition-all duration-300 rounded-lg cursor-pointer"
                src={TrayMenu}
                alt="Tray Menu"
                priority
                placeholder="blur"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartyOrder;
