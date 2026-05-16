"use client";
import React from "react";
import CeoImage from "@/public/Ceo/Ceo.jpeg";
import Image from "next/image";
import Animated from "./layout/Animated";

const CeoMessage = () => {
  return (
    <section className="py-10 bg-light-ivory sm:py-16 lg:py-24">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid items-center grid-cols-1 lg:grid-cols-2 gap-x-12 xl:gap-x-24 gap-y-12">
          <div className="relative lg:mb-12">
            <Image
              className="absolute -right-0 -bottom-8 xl:-bottom-12 xl:-right-4"
              src="https://cdn.rareblocks.xyz/collection/celebration/images/content/3/dots-pattern.svg"
              alt=""
              width={100}
              height={100}
            />

            <div className="pl-3 pr-2 sm:pl-12 sm:pr-6">
              <div className="relative">
                <Image
                  src={CeoImage}
                  alt="CEO"
                  className="self-end transition-transform duration-300 rounded-custom--lg hover:scale-105 "
                />
              </div>
            </div>
          </div>

          <div className="2xl:pl-16">
            <Animated delay={0.4} variant="top-sm">
              <h1 className="mb-4 text-3xl font-bold tracking-tight heading-second text-neutral-900 text-accent sm:text-3xl lg:text-4xl ">
                CEO & Head Chef of Butt Karahi Canada
              </h1>
            </Animated>
            <p className="text-xl leading-relaxed text-gray-900 mt-9">
              Imtiaz Butt the visionary owner and head chef, Butt Karahi Canada
              is a leader in serving mouth-watering cuisine. This passion for
              true flavors and quality drives Imtiaz to lead the culinary team
              in creating fine dining experiences. As a devoted chef, Imtiaz
              ensures only the finest quality of halal meat in all the dishes,
              thereby giving them a rich, flavorful taste while adhering to
              authentic recipes.
            </p>
            <p className="mt-6 text-xl leading-relaxed text-gray-900">
              Beyond his contributions in the kitchen, Butt Karahi Canada&apos;s
              founder is its CEO, responsible for the brand&apos;s overall
              vision and development. His tenets for quality, authenticity, and
              innovation continue to propel the restaurant&apos;s success
              forward.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CeoMessage;
