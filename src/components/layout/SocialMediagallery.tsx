"use client";
import React from "react";
import Image from "next/image";
import clsx from "clsx";
import { paddingBot, paddingTop } from "@/utils/props";
import { motion } from "framer-motion"; // Import Framer Motion
import SocialLink from "../ui/SocialLink";
import GrilledSkewers from "@/public/social/Image1.jpg";
import CurryDish from "@/public/social/Image15.jpeg";
import SpicesInPan from "@/public/social/Image3.jpg";
import TraditionalMeal from "@/public/menu/Cheeseballs.jpeg";
import CookingOnFlames from "@/public/social/Image5.jpg";
import BakedBread from "@/public/social/Image6.jpg";
import FlambeedDish from "@/public/social/Image19.jpeg";
import SpicyCurry from "@/public/social/Image9.jpeg";
import DessertBowl from "@/public/social/Image10.png";
import AssortedDishesTable from "@/public/social/Image11.jpeg";
import ChefPreparingSkewers from "@/public/social/Image12.jpg";
import OrangeJuice from "@/public/social/Image14.jpg";

const ImagesGallery = [
  { src: GrilledSkewers, alt: "Grilled skewers on a barbecue" },
  { src: CurryDish, alt: "Delicious curry dish with herbs" },
  { src: SpicesInPan, alt: "Spices and ingredients in a pan" },
  { src: FlambeedDish, alt: "Traditional meal with rice and sides" },
  { src: CookingOnFlames, alt: "Food cooking over open flames" },
  { src: BakedBread, alt: "Baked bread with a golden crust" },
  { src: TraditionalMeal, alt: "Dish being flambéed with flames" },
  { src: SpicyCurry, alt: "Spicy curry garnished with cilantro" },
  { src: DessertBowl, alt: "Creamy dessert in a bowl" },
  { src: AssortedDishesTable, alt: "Assorted dishes on a wooden table" },
  { src: ChefPreparingSkewers, alt: "Chef preparing meat skewers" },
  { src: OrangeJuice, alt: "Refreshing glass of orange juice" },
];

type Props = { pb?: "md" | "xl"; pt?: "md" | "xl" };

const SocialMediagallery = ({ pb = "md", pt = "md" }: Props) => {
  return (
    <section
      id="Categories"
      className={clsx("bg-neutral-900", paddingTop[pt], paddingBot[pb])}
    >
      <div className="container mx-auto text-center">
        <motion.h2
          className="relative mb-4 text-center heading-second text-neutral-200"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2 }}
        >
          <span className="relative z-10">FOLLOW US ON SOCIAL MEDIA</span>
        </motion.h2>

        {/* Social Links Section */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-8 mb-8 md:flex-row"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                staggerChildren: 0.4, // Stagger children animations
              },
            },
          }}
        >
          <motion.div
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
          >
            <SocialLink
              variant="facebook"
              url="https://www.facebook.com/buttkarahica/"
              aria-label="Visit Butt Karahi on Facebook"
            />
          </motion.div>
          <motion.div
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
          >
            <SocialLink
              variant="instagram"
              url="https://www.instagram.com/buttkarahicanada/"
              aria-label="Visit Butt Karahi on Instagram"
            />
          </motion.div>
          <motion.div
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
          >
            <SocialLink
              variant="tiktok"
              url="https://www.tiktok.com/@buttkarahicanada"
              aria-label="Visit Butt Karahi on TikTok"
            />
          </motion.div>
          <motion.div
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
          >
            <SocialLink
              variant="yelp"
              url="https://www.yelp.ca/biz/butt-karahi-mississauga?utm_source=ishare"
              aria-label="Visit Butt Karahi on Yelp"
            />
          </motion.div>
        </motion.div>

        {/* Decorative Divider Line */}
        <motion.div
          className="w-80 h-[1px] bg-neutral-500 mx-auto mb-8"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1 }}
        ></motion.div>

        {/* Masonry-Style Image Grid */}
        <motion.div
          className="grid max-w-6xl grid-cols-2 gap-4 mx-auto md:grid-cols-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.3, // Stagger animations for each image
              },
            },
          }}
        >
          {ImagesGallery.map((item, index) => (
            <motion.div
              key={index}
              className="relative w-full h-60"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
            >
              <Image
                className="rounded-lg"
                src={item.src}
                alt={item.alt}
                fill
                priority
                style={{ objectFit: "cover" }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SocialMediagallery;
