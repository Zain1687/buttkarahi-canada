"use client";
import React from "react";
import clsx from "clsx";
import { motion } from "framer-motion"; // Import Framer Motion
import { paddingBot, paddingTop } from "@/utils/props";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import Image from "next/image";
import Page1 from "@/public/menu/fullMenu/Page1.jpeg";
import Page2 from "@/public/menu/fullMenu/Page2.jpeg";
import Page3 from "@/public/menu/fullMenu/Page3.jpeg";
import Page4 from "@/public/menu/fullMenu/Page4.jpeg";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

type Props = {
  pb?: "md" | "xl";
  pt?: "md" | "xl";
};

export default function FullMenu({ pb = "md", pt = "md" }: Props) {
  const images = [
    { src: Page1, alt: "Butt Karahi Menu" },
    { src: Page2, alt: "Butt Karahi Menu" },
    { src: Page3, alt: "Butt Karahi Menu" },
    { src: Page4, alt: "Butt Karahi Menu" },
  ];

  return (
    <section
      id="Menu"
      className={clsx(
        "bg-neutral-900 relative",
        paddingTop[pt],
        paddingBot[pb]
      )}
    >
      <div id="menu" className="absolute -top-20"></div>
      <div className="container container--xs">
        <div className="mx-auto">
          {/* <h2 className="relative mb-4 text-4xl font-bold text-center font-brush text-primary-500">
            <span className="relative z-10"> Goat | Chicken | Vegetarian</span>
          </h2> */}

          {/* Swiper Slider */}
          <Swiper
            slidesPerView={1} // Show one slide at a time on mobile
            spaceBetween={10}
            navigation
            pagination={{ clickable: true }}
            modules={[Navigation]}
            className="mySwiper"
            breakpoints={{
              640: {
                slidesPerView: "auto", // Enable multiple slides for larger screens
              },
            }}
          >
            {images.map((image, index) => (
              <SwiperSlide
                key={index}
                className="flex items-center justify-center"
                style={{ width: "100%" }} // Full width on mobile
              >
                {/* Motion Wrapper for Animation */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.2,
                  }}
                  className="flex items-center justify-center"
                >
                  <Image
                    className="object-cover w-full h-auto mx-auto transition-all duration-300 rounded-lg cursor-pointer "
                    src={image.src}
                    alt={image.alt}
                    priority
                    placeholder="blur"
                  />
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
