"use client";
import React from "react";
import Button from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";
import { useAnimation, motion } from "framer-motion";
import SocialLink from "../ui/SocialLink";
import Animated from "./Animated";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import HeroImage from "@/public/hero/HeroImage.avif";
import clsx from "clsx";

export default function Hero() {
  const animationControls = useAnimation();
  const isMobile = useMediaQuery(`(max-width: 768px)`);

  const animationVariants = {
    visible: { opacity: 1 },
    hidden: { opacity: 0 },
  };

  const handleVideoLoaded = () => {
    animationControls.start("visible");
  };

  return (
    <section
      id="Hero"
      className="relative w-full h-screen bg-right bg-no-repeat bg-cover bg-neutral-900"
      style={{
        backgroundImage: `linear-gradient(to right, rgba(0,0,0,1), rgba(0,0,0,0))`,
      }}
    >
      {/* Background Gradient Overlay */}
      <div
        className={clsx(
          "absolute top-0 left-0 z-10 w-full h-full",
          isMobile
            ? "bg-gradient-to-r from-neutral-900 to-neutral-900/40"
            : "bg-gradient-to-r from-neutral-900",
        )}
      ></div>

      {/* Video or Fallback Image */}
      <motion.div
        initial="hidden"
        animate={animationControls}
        variants={animationVariants}
        transition={{ ease: "easeOut", duration: 1.5 }}
      >
        {!isMobile ? (
          <video
            className="absolute top-0 left-0 object-cover w-full h-full"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onCanPlayThrough={handleVideoLoaded} // Trigger as soon as enough data is loaded
          >
            <source src="/video/HomePageVideo2.0.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        ) : (
          <Image
            className="absolute top-0 left-0 object-cover object-left w-full h-full"
            src={HeroImage}
            fill
            onLoad={handleVideoLoaded}
            priority
            alt="Delicious dishes at Butt Karahi"
          />
        )}
      </motion.div>

      <div className="container z-10 w-full h-full mx-auto">
        <div className="grid w-full h-full max-w-full mx-auto md:grid-cols-2">
          <div className="z-10 flex flex-col self-center justify-between h-full max-w-xs py-8 sm:max-w-sm md:max-w-xl">
            <div></div>
            <div>
              {/* Main Heading for SEO */}
              <Animated
                as="h1"
                delay={0.4}
                variant="top-sm"
                className="mt-3 mb-4 heading-first text-neutral-200"
              >
                Taste the Tradition
                <br />
                <span className="text-primary-500"> of Butt Karahi</span>
              </Animated>
              <Animated
                as="p"
                delay={0.6}
                variant="top-sm"
                style={{ fontStyle: "italic", fontSize: "1.2em" }}
              >
                Where taste matches your Appetite
              </Animated>

              {/* Call-to-Action Button */}
              <Animated delay={0.9} className="flex flex-row gap-8 mt-8">
                <Link href="/new-menu">
                  <Button variant="primary">Explore Menu</Button>
                </Link>
              </Animated>
            </div>

            {/* Social Links */}
            <div className="flex flex-row items-center gap-8 left-40 bottom-20">
              <Animated
                type="spring"
                delay={1.2}
                duration={0.5}
                variant="top-sm"
              >
                <SocialLink
                  variant="facebook"
                  url="https://www.facebook.com/buttkarahica/"
                  aria-label="Visit Butt Karahi on Facebook"
                />
              </Animated>
              <Animated
                type="spring"
                delay={1.35}
                duration={0.5}
                variant="top-sm"
              >
                <SocialLink
                  variant="instagram"
                  url="https://www.instagram.com/buttkarahicanada/"
                  aria-label="Visit Butt Karahi on Instagram"
                />
              </Animated>
              <Animated
                type="spring"
                delay={1.5}
                duration={0.5}
                variant="top-sm"
              >
                <SocialLink
                  variant="tiktok"
                  url="https://www.tiktok.com/@buttkarahicanada"
                  aria-label="Visit Butt Karahi on TikTok"
                />
              </Animated>
              <Animated
                type="spring"
                delay={1.5}
                duration={0.5}
                variant="top-sm"
              >
                <SocialLink
                  variant="yelp"
                  url="https://www.yelp.ca/biz/butt-karahi-mississauga?utm_source=ishare"
                  aria-label="Visit Butt Karahi on Yelp"
                />
              </Animated>

              {/* Decorative Divider Line */}
              <Animated
                variant="left"
                delay={1.4}
                className="w-80 h-[1px] bg-neutral-500"
              ></Animated>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
