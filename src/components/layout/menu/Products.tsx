"use client";

import React from "react";
import Product from "../../modules/Product/Product";
import ScrollAnimated from "../ScrollAnimated";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/navigation";
import { paddingBot, paddingTop } from "@/utils/props";
import clsx from "clsx";
import RotatingTextWithIcon from "@/components/RotatingTextWithIcon";
import menu from "./menus/sharedMenu";

const products = [...menu.Karahi, ...menu.Vegetarian];

type Props = {
  pb?: "md" | "xl";
  pt?: "md" | "xl";
};

export default function Products({ pb = "md", pt = "md" }: Props) {
  return (
    <section
      id="Products"
      className={clsx(
        "bg-neutral-900 featured-section",
        paddingTop[pt],
        paddingBot[pb],
      )}
    >
      <ScrollAnimated className="container container--sm">
        <div className="mx-auto">
          <h1 className="relative mb-4 text-center heading-second text-neutral-200">
            <span className="relative z-10">Featured</span>
          </h1>

          <div className="flex items-center justify-center w-full">
            <svg
              className="self-center"
              width="150"
              height="15"
              viewBox="0 0 230 23"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.21704 1.23157L29.617 21.2316L57.9171 1.23157L86.317 21.2316L114.717 1.23157L143.017 21.2316L171.417 1.23157L199.817 21.2316L228.217 1.23157"
                stroke="#f00"
                className="stroke-primary-500"
                strokeWidth="3"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <section className="mt-8 space-y-8 lg:mt-12">
            <Swiper
              slidesPerView={1}
              spaceBetween={30}
              navigation
              autoplay={{
                delay: 2000,
                disableOnInteraction: false,
              }}
              speed={2000}
              loop
              modules={[Navigation, Autoplay]}
            >
              {products.map((item, index) => (
                <SwiperSlide key={`${item.category}-${item.id}-${index}`}>
                  <Product
                    price={item.price ?? item.priceFull ?? item.priceHalf ?? 0}
                    imgSrc={item.image}
                    title={item.title}
                    description={item.description}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </section>

          <RotatingTextWithIcon
            positionStyle={{ top: "80px", right: "100px", zIndex: 999 }}
          />
        </div>
      </ScrollAnimated>
    </section>
  );
}
