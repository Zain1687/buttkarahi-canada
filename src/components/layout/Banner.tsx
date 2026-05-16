"use client";
import React from "react";
import Button from "../ui/Button";
import Link from "next/link";
import Image from "next/image";
import Image6 from "@/public/about/buttkarahi.jpg";
import { motion } from "framer-motion"; // Import Framer Motion

export default function Banner() {
  return (
    <section id="Banner" className="py-section bg-neutral-900">
      <motion.div
        className="container mx-auto container--sm"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <div className="grid w-full h-full grid-cols-1 mx-auto md:grid-cols-2">
          {/* Text Section */}
          <motion.div
            className="flex flex-col self-center max-w-xl"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h2
              className="mt-8 mb-8 text-5xl font-semibold font-brush text-neutral-200"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
            >
              Let’s <span className="text-primary-500">Eat.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="text-xl text-primary-500">
                {" "}
                Monday to Sunday
              </span>
              <br />
              We’re here to serve you with care and delicious flavors.
              <br />
              Join us any day of the week for a meal you’ll love!
            </motion.p>
            <motion.div
              className="flex flex-row gap-8 mt-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Link href="/new-menu">
                <Button variant="primary">Check our menu</Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Image Section */}
          <motion.div
            className="hidden md:block"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <Image
              className="object-cover w-full h-64 rounded-lg md:h-96"
              width={764}
              height={955}
              priority
              src={Image6}
              alt={"Butt Karahi Image"}
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
