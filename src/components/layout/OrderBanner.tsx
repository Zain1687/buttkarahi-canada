"use client";
import Image from "next/image";
import React from "react";
import bannerBK from "@/public/banner/caption.jpeg";
import { motion } from "framer-motion"; // Import Framer Motion
import Link from "next/link";
import Button from "../ui/Button";

const OrderBanner = () => {
  return (
    <section className="w-full h-full md:max-h-[75vh] overflow-hidden bg-neutral-900 text-white flex items-center">
      <div className="pl-4 mx-auto">
        <motion.div
          className="grid items-center grid-cols-1 gap-8 md:grid-cols-2"
          initial="hidden"
          whileInView="visible" // Triggers when in view
          viewport={{ once: true, amount: 0.3 }} // Trigger once, when 30% of the component is in view
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                staggerChildren: 0.2, // Stagger animations for children
              },
            },
          }}
        >
          {/* <RotatingTextWithIcon
            positionStyle={{
              bottom: "100px",
              right: "-170px",
            }}
          /> */}
          {/* Text Section */}
          <motion.div
            className="pl-4 md:pl-16"
            variants={{
              hidden: { opacity: 0, x: -50 },
              visible: { opacity: 1, x: 0 },
            }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="mt-3 mb-4 text-2xl font-bold md:text-2xl 2xl:text-6xl heading-first text-primary-500"
              variants={{
                hidden: { opacity: 0, y: -20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ delay: 0.2 }}
            >
              Butt Karahi
              <br />
              <span className="mt-2 text-5xl text-neutral-200">
                Authentic Pakistani Cuisine
              </span>
            </motion.h1>
            <motion.h2
              className="mt-4 text-3xl font-bold sm:text-5xl md:text-xl"
              variants={{
                hidden: { opacity: 0, y: -20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ delay: 0.4 }}
            >
              <span
                style={{ fontStyle: "italic" }}
                className="text-primary-500"
              >
                {" "}
                HALAL | FRESH MEAT | DELICIOUS
              </span>
            </motion.h2>
            <motion.p
              className="max-w-lg mt-6 text-lg leading-relaxed "
              variants={{
                hidden: { opacity: 0, y: -20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ delay: 0.6 }}
            >
              At Butt Karahi, we believe in creating memories through food.
              Whether you’re a long-time fan of Punjabi cuisine or experiencing
              it for the first time, we invite you to enjoy dishes that
              celebrate tradition and excite your taste buds.
            </motion.p>
            <motion.p
              className="mt-4 text-lg leading-relaxed"
              variants={{
                hidden: { opacity: 0, y: -20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ delay: 0.8 }}
            ></motion.p>
            <motion.p
              className="mt-4 text-lg leading-relaxed"
              variants={{
                hidden: { opacity: 0, y: -20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ delay: 1.0 }}
            ></motion.p>
            <motion.div
              className="flex flex-row gap-8 mt-8"
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ delay: 1.2 }}
            >
              <Link href="/contact-us">
                <Button variant="primary">Order Now</Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Image Section */}
          <motion.div
            className="relative"
            variants={{
              hidden: { opacity: 0, x: 50 },
              visible: { opacity: 1, x: 0 },
            }}
            transition={{ duration: 0.8 }}
          >
            <Image
              className="w-full max-h-[80vh] object-cover"
              src={bannerBK}
              alt="Delicious Karahi Dish"
              width={600}
              height={400}
              priority
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default OrderBanner;
