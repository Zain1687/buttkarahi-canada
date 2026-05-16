"use client";
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { motion } from "framer-motion"; // Import Framer Motion
import Image, { StaticImageData } from "next/image";
import Bohemia from "@/public/video/Thumbnails/Bohemia.jpeg";
import KhalidBaig from "@/public/video/Thumbnails/KhalidBaig.jpeg";
import IqraKhalid from "@/public/video/Thumbnails/IqraKhalid.jpeg";
import ShamIdrees from "@/public/video/Thumbnails/ShamIdrees.jpeg";
import QasimAliShah from "@/public/video/Thumbnails/QasimAliShah.jpeg";
import IqrarUlHassan from "@/public/video/Thumbnails/IqrarulHassan.png";
import HafizAhmed from "@/public/video/Thumbnails/HafizAhmed.png";

interface CelebsReviewsMember {
  id: number;
  name: string;
  role: string;
  videoUrl?: string;
  thumbnailUrl: StaticImageData;
}

const CelebsReviewsMembers: CelebsReviewsMember[] = [
  {
    id: 0,
    name: "Bohemia",
    role: "Pakistani Rapper and Singer",
    videoUrl: "/video/02.mp4",
    thumbnailUrl: Bohemia,
  },
  {
    id: 1,
    name: "Iqrar Ul Hassan",
    role: "Investigative Journalist, Television Host",
    videoUrl: "/video/Iqrarulhassan.mp4",
    thumbnailUrl: IqrarUlHassan,
  },

  {
    id: 2,
    name: "Iqra Khalid",
    role: "Politician",
    videoUrl: "/video/03.mp4",
    thumbnailUrl: IqraKhalid,
  },
  {
    id: 3,
    name: "Qasim Ali Shah",
    role: "Motivational Speaker",
    videoUrl: "/video/05.mp4",
    thumbnailUrl: QasimAliShah,
  },
  {
    id: 4,
    name: "Khalid Baig",
    role: "Singer",
    videoUrl: "/video/01.mp4",
    thumbnailUrl: KhalidBaig,
  },
  {
    id: 6,
    name: "Hafiz Ahmed",
    role: "E-Commerce Expert & Amazon Seller",
    videoUrl: "/video/HafizAhmed.mp4",
    thumbnailUrl: HafizAhmed,
  },
  {
    id: 7,
    name: "Sham Idrees",
    role: "Internet Celebrity",
    videoUrl: "/video/06.mp4",
    thumbnailUrl: ShamIdrees,
  },
];

export default function CelebsReviews() {
  const [playingVideoIndex, setPlayingVideoIndex] = useState<number | null>(
    null
  );

  const handleVideoClick = (index: number) => {
    setPlayingVideoIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <section
      id="Team"
      className="relative bg-neutral-900 py-section team-section"
    >
      <div id="staff" className="absolute -top-20"></div>
      <motion.div
        className="container"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="mb-8 text-center text-neutral-200 heading-second">
          Stars we have served at Butt Karahi
        </h2>
        <Swiper
          slidesPerView={1}
          spaceBetween={30}
          navigation={true}
          modules={[Navigation]}
          className="!pb-16"
          breakpoints={{
            319: { slidesPerView: 1 },
            639: { slidesPerView: 2 },
            767: { slidesPerView: 3 },
            1023: { slidesPerView: 3 },
            1535: { slidesPerView: 4 },
          }}
        >
          {CelebsReviewsMembers.map(
            ({ id, name, role, videoUrl, thumbnailUrl }, index) => (
              <SwiperSlide key={id}>
                <motion.section
                  className="flex flex-col items-center justify-center w-full max-w-full gap-4 text-center lg:max-w-sm"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                >
                  <div className="relative">
                    {playingVideoIndex === index ? (
                      <video
                        src={videoUrl}
                        controls
                        autoPlay
                        className="w-[480px] h-[470px] object-cover rounded-lg shadow-lg"
                        onClick={() => setPlayingVideoIndex(null)} // Close video playback on click
                      />
                    ) : (
                      <motion.div
                        className="relative cursor-pointer"
                        whileHover={{ scale: 1.05 }}
                        onClick={() => handleVideoClick(index)}
                      >
                        <Image
                          src={thumbnailUrl}
                          alt={`${name} Thumbnail`}
                          className="w-[480px] h-[470px] object-cover rounded-lg shadow-lg"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-lg">
                          <motion.button
                            className="text-4xl text-white"
                            whileHover={{ scale: 1.2 }}
                          >
                            ▶
                          </motion.button>
                        </div>
                      </motion.div>
                    )}
                  </div>
                  <h5 className="mt-4 text-2xl font-semibold text-neutral-100">
                    {name}
                  </h5>
                  <p className="text-lg text-neutral-400">{role}</p>
                </motion.section>
              </SwiperSlide>
            )
          )}
        </Swiper>
      </motion.div>
    </section>
  );
}
