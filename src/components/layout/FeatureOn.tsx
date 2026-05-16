"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import foodMag from "@/public/featureOn/foodmag.webp";
import yelp from "@/public/featureOn/yelp.webp";
import goodfood from "@/public/featureOn/goodfood.webp";
import tripadvisor from "@/public/featureOn/tripadvisor.webp";

const FeatureOn = () => {
  return (
    <section className="py-10 sm:py-16 lg:py-20 bg-light-ivory py-section">
      {/* Heading Animation */}
      <motion.h2
        className="relative mb-8 text-5xl font-bold text-center font-brush text-neutral-900"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <span className="relative z-10 mb-3 text-primary-500">Featured On</span>
      </motion.h2>

      {/* Image Grid */}
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <motion.div
          className="grid items-center justify-center grid-cols-2 gap-10 text-center sm:gap-y-16 sm:grid-cols-3 xl:grid-cols-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.2, // Stagger each image animation
              },
            },
          }}
        >
          {/* Individual Images */}
          {[
            {
              src: foodMag,
              alt: "Food Magazine",
            },
            {
              src: yelp,
              alt: "yelp",
            },
            {
              src: goodfood,
              alt: "Good Food",
            },
            {
              src: tripadvisor,
              alt: "Trip Advisor",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="relative"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Image
                className="object-contain w-auto h-20 mx-auto"
                src={item.src}
                alt={item.alt}
                width={100}
                height={80}
                priority
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeatureOn;
