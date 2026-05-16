"use client";
import React from "react";
import CategoryTile from "../ui/CategoryTile";
import clsx from "clsx";
import { paddingBot, paddingTop } from "@/utils/props";
import ScrollAnimated from "./ScrollAnimated";
import Link from "next/link";
import useMenuTabsStore from "../../stores/useMenuTabsStore";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import {
  FaPizzaSlice, // For Appetizers
  FaChild, // For Kids Menu
  FaUtensils, // For Karahi (General food icon)
  FaFire, // For Bar B.Q
  FaCarrot, // For Vegetarian
  FaBreadSlice, // For Naan & Breads
  FaIceCream, // For Desserts
  FaCoffee,
  FaFish,
  FaPlus, // For Cold & Hot Drinks,FaFish
} from "react-icons/fa";
import { MdOutlineRiceBowl } from "react-icons/md";

// Image imports
import buttSpecialGoatKarahi from "@/public/menu/Butt special goat karahi.webp";
import Beefkarahi from "@/public/menu/Butt special beef karahi.webp";
import ButtSpecialDesiChicken from "@/public/menu/Butt special boneless chicken karahi.webp";
import paneerKarahi from "@/public/menu/Paneer karahi.webp";
import daalChanna from "@/public/menu/Daal Chana.webp";
import RotatingTextWithIcon from "../RotatingTextWithIcon";
import { motion } from "framer-motion"; // Import Framer Motion

// Category data array
const categoryData = [
  {
    id: 2,
    title: "Chicken Karahi",
    imgSrc: ButtSpecialDesiChicken,
    width: 384,
    height: 384,
  },
  {
    id: 2,
    title: "Veal Karahi",
    imgSrc: Beefkarahi,
    width: 384,
    height: 682,
    span: 2,
  },
  {
    id: 2,
    title: "Goat Karahi",
    imgSrc: buttSpecialGoatKarahi,
    width: 384,
    height: 426,
  },
  {
    id: 5,
    title: "Paneer Karahi",
    imgSrc: paneerKarahi,
    width: 384,
    height: 256,
  },
  { id: 5, title: "Daal Karahi", imgSrc: daalChanna, width: 384, height: 256 },
];

const menuLinks = [
  { id: 0, label: "Appetizers", icon: <FaPizzaSlice /> },
  { id: 1, label: "Kids Menu", icon: <FaChild /> },
  { id: 2, label: "Karahi", icon: <FaUtensils /> },
  { id: 3, label: "Bar B.Q", icon: <FaFire /> },
  { id: 4, label: "Rice Creations", icon: <MdOutlineRiceBowl /> },
  { id: 5, label: "Vegetarian", icon: <FaCarrot /> },
  { id: 6, label: "Sea Food", icon: <FaFish /> },
  { id: 7, label: "Naan & Breads", icon: <FaBreadSlice /> },
  { id: 8, label: "Desserts", icon: <FaIceCream /> },
  { id: 9, label: "Add Ons", icon: <FaPlus /> },
  { id: 10, label: "Cold & Hot Drinks", icon: <FaCoffee /> },
];

type Props = { pb?: "md" | "xl"; pt?: "md" | "xl" };

export default function Categories({ pb = "md", pt = "md" }: Props) {
  const { setTab } = useMenuTabsStore();
  const isMobile = useMediaQuery(`(max-width: 1280px)`);

  return (
    <section
      id="Categories"
      className={clsx("bg-neutral-900", paddingTop[pt], paddingBot[pb])}
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }} // Start hidden
        whileInView={{ opacity: 1, y: 0 }} // Animate when in view
        viewport={{ once: true, amount: 0.5 }} // Trigger when 50% of the element is in view
        transition={{ duration: 0.8 }}
        className="relative mb-8 text-5xl font-bold text-center font-brush text-neutral-900"
      >
        <span className="relative z-10 mb-3 text-neutral-200">
          Featured Delicacies
        </span>
      </motion.h2>

      <ScrollAnimated className={clsx(!isMobile && "container container--sm")}>
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-6 auto-rows-[1fr] relative"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                staggerChildren: 0.2, // Stagger the child animations
              },
            },
          }}
        >
          {categoryData.map((item, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <CategoryTile
                tabId={item.id}
                title={item.title}
                imgSrc={item.imgSrc}
              />
            </motion.div>
          ))}

          <motion.div
            className="relative w-full h-full p-4 text-neutral-100"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex flex-col justify-center h-full gap-2 px-2 mx-auto text-base font-medium sm:text-lg w-fit sm:mx-0 sm:px-3 md:px-4 lg:px-6 xl:px-8 md:gap-0 xl:gap-2 xl:text-2xl">
              {menuLinks.map((link) => (
                <Link
                  key={link.id}
                  href="/new-menu"
                  className="hover:underline w-fit"
                >
                  <motion.span
                    onClick={() => setTab(link.id)}
                    className="flex items-center gap-2"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="text-primary-500">{link.icon}</span>
                    {link.label}
                  </motion.span>
                </Link>
              ))}
            </div>
          </motion.div>
          <RotatingTextWithIcon
            positionStyle={{
              bottom: "100px",
              right: "-100px",
            }}
          />
        </motion.div>
      </ScrollAnimated>
    </section>
  );
}
