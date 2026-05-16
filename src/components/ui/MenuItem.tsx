import Image, { StaticImageData } from "next/image";
import React from "react";
import { motion } from "framer-motion";

type Props = {
  price?: number;
  priceHalf?: number;
  priceFull?: number;
  title?: string;
  description?: string;
  image?: string | StaticImageData;
  largePrice?: number;
  smallPrice?: number;
  subtitle?: string;
};

export default function MenuItem({
  price,
  priceHalf,
  priceFull,
  title,
  description,
  image,
  largePrice,
  smallPrice,
  subtitle,
}: Props) {
  return (
    <motion.div
      className="relative flex flex-col w-full my-6 bg-white border rounded-lg shadow-sm md:flex-row border-slate-200"
      initial={{ opacity: 0, y: 20 }} // Start with opacity 0 and slight vertical offset
      animate={{ opacity: 1, y: 0 }} // Animate to full opacity and normal position
      transition={{ duration: 0.6, ease: "easeOut" }} // Adjust speed and easing
      whileHover={{ scale: 1.03 }} // Slightly scale up on hover
    >
      <div className="relative p-2.5 md:w-2/5 shrink-0 overflow-hidden bg-gray-200">
        <Image
          src={image || ""}
          alt={title || "Delicious food served at Butt Karahi"}
          width={600} // specify the width in pixels
          height={300} // specify the height in pixels
          priority
          className="object-contain w-[600px] h-[300px] rounded-md md:rounded-lg"
        />
      </div>
      <div className="p-6">
        <h3 className="mb-2 text-xl font-semibold text-slate-800 font-brush">
          {title || "Untitled Item"}
        </h3>
        <p className="mb-4 text-base font-bold text-primary-500">
          {subtitle || ""}
        </p>
        <p className="mb-4 text-base text-neutral-900">
          {description || "No description available."}
        </p>
        <div className="flex flex-col items-start">
          {price !== undefined && (
            <span className="text-xl font-bold text-primary-500 font-brush">
              CAD {price.toFixed(2)}
            </span>
          )}

          {largePrice !== undefined && (
            <span className="text-xl font-bold text-primary-500 font-brush">
              Large: CAD {largePrice.toFixed(2)}
            </span>
          )}
          {priceHalf !== undefined && (
            <span className="text-xl font-bold text-primary-500 font-brush">
              Half: CAD {priceHalf.toFixed(2)}
            </span>
          )}
          {smallPrice !== undefined && (
            <span className="text-xl font-bold text-primary-500 font-brush">
              Small: CAD {smallPrice.toFixed(2)}
            </span>
          )}
          {priceFull !== undefined && (
            <span className="text-xl font-bold text-primary-500 font-brush">
              Full: CAD {priceFull.toFixed(2)}
            </span>
          )}
          {price === undefined &&
            priceHalf === undefined &&
            smallPrice === undefined &&
            largePrice === undefined &&
            priceFull === undefined && (
              <span className="self-center text-xl font-medium text-red-600">
                Price not available
              </span>
            )}
        </div>
      </div>
    </motion.div>
  );
}
