"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { FaMapMarkerAlt } from "react-icons/fa";
import Button from "../ui/Button";
import { LOCATIONS } from "@/data/locations";
import { motion } from "framer-motion"; // Import Framer Motion

const LocationSlider = () => {
  return (
    <section className="w-full pt-16 bg-neutral-900">
      <div className="w-full max-w-screen-xl px-4 mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }} // Animation start
          whileInView={{ opacity: 1, y: 0 }} // Trigger when in view
          viewport={{ once: true, amount: 0.3 }} // Trigger once and 30% in viewport
          transition={{ duration: 0.8 }}
          className="relative mb-8 text-5xl font-bold text-center font-brush text-neutral-900"
        >
          <span className="relative z-10 mb-3 text-neutral-200">
            Our Locations
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-8 text-center text-gray-300"
        >
          Find us at various locations across Canada
        </motion.p>
        <Swiper
          spaceBetween={30}
          navigation={true}
          pagination={{ clickable: true }}
          modules={[Navigation]}
          className="LocationSwiper"
        >
          {LOCATIONS.map((location, index) => (
            <SwiperSlide key={index}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }} // Animation on mount
                whileInView={{ opacity: 1, scale: 1 }} // Trigger when in view
                viewport={{ once: true, amount: 0.3 }} // Trigger once when 30% is in view
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative grid grid-cols-1 gap-2 overflow-hidden bg-gray-800 border border-gray-700 rounded-lg shadow-md md:grid-cols-2"
              >
                <Image
                  src={location.image!}
                  alt={`${location.name} Location`}
                  width={600}
                  height={400}
                  priority
                  className="object-cover w-full h-64 md:h-80"
                />
                <div className="flex flex-col justify-between p-6 text-center md:text-left">
                  <motion.h2
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ delay: 0.4 }}
                    className="text-3xl text-primary-400"
                  >
                    <span className="text-primary-500 font-brush">
                      {location.name}
                    </span>
                  </motion.h2>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ delay: 0.5 }}
                    className="flex items-center text-gray-400"
                  >
                    <div className="flex items-center justify-center space-x-2">
                      <FaMapMarkerAlt className="flex-shrink-0 w-8 h-8 text-red-500 " />
                    <p className="text-base break-words">
                      {location.addressLines.join(" ")}
                    </p>
                    </div>
                  </motion.div>
                  <Link
                    href={location.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="primary" className="mt-4">
                      View Location
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default LocationSlider;
