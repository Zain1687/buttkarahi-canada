"use client";
import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import CardTestimonial from "../modules/CardTestimonial";
import Reviews from "../../lib/reviews.json";

export const Testimonials = () => {
  const swiperRef = useRef<any>(null);

  // Stop or start autoplay based on tooltip state
  const handleTooltipToggle = (isOpen: boolean) => {
    if (swiperRef.current) {
      if (isOpen) {
        swiperRef.current.autoplay.stop();
      } else {
        swiperRef.current.autoplay.start();
      }
    }
  };

  return (
    <section id="Testimonials" className="bg-light-ivory py-section">
      <div className="container container--sm">
        <h2 className="mb-8 text-2xl font-semibold text-center capitalize font-brush lg:mb-12 text-neutral-800 lg:text-3xl">
          They All Love Our Karahi
        </h2>
        <p className="mb-8 text-center text-neutral-700 lg:mb-12">
          Our food speaks for itself. Read our reviews from Google!
        </p>
        <Swiper
          spaceBetween={30}
          navigation={true}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          modules={[Navigation, Pagination, Autoplay]}
          className="mySwiper"
          loop={true}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            640: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
            1280: {
              slidesPerView: 4,
            },
            1536: {
              slidesPerView: 4, // Show 5 slides on very wide screens
            },
          }}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
        >
          {Reviews.map(
            ({ id, name, avatarUrl, content, rating, isVerified, date }) => (
              <SwiperSlide key={id}>
                <CardTestimonial
                  name={name}
                  avatarUrl={avatarUrl}
                  content={content}
                  rating={rating}
                  isVerified={isVerified}
                  date={date}
                  onTooltipToggle={handleTooltipToggle}
                />
              </SwiperSlide>
            )
          )}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
