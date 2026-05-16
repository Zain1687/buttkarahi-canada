"use client";
import Image from "next/image";
import Banner from "@/public/banner/Desi-Chicken-Karahi-Butt-Karahi.png";
import Animated from "./Animated";

const JoinUs = () => {
  return (
    <section className="w-full  h-auto md:h-[80vh] overflow-hidden bg-neutral-900 text-white flex items-center">
      <div className="grid items-center grid-cols-1 gap-8 md:grid-cols-2">
        <div className="relative order-2 md:order-1">
          <Image
            className="object-cover w-full h-full rounded-lg shadow-lg"
            src={Banner}
            alt="Delicious Karahi Dish"
            width={600}
            height={400}
            priority
          />
        </div>
        {/* Text Section */}
        <div className="order-1 px-4 md:order-2 md:px-0">
          <Animated
            delay={0.4}
            variant="top-sm"
            className="mb-4 text-3xl font-bold text-center sm:text-4xl md:text-5xl heading-first text-neutral-200 md:text-left"
          >
            Join Us for an Unforgettable Dining Experience!
          </Animated>
          <h2 className="mt-2 mb-4 text-2xl font-semibold text-center text-primary-500 md:text-left">
            BUTT KARAHI
          </h2>
          <p className="max-w-lg mt-4 text-base leading-relaxed text-center sm:text-lg md:text-left">
            At Butt Karahi, we don’t just serve food; we create connections
            through flavors. Whether you’re a long-time lover of Punjabi cuisine
            or trying it for the first time, we invite you to indulge in dishes
            that celebrate tradition and authenticity.
          </p>
          <p className="max-w-lg mt-4 text-base leading-relaxed text-center sm:text-lg md:text-left">
            Visit us today and let the unforgettable flavors of Pakistan delight
            your senses!
          </p>
        </div>
      </div>
      {/* <div className="relative w-5 h-5">
        <RotatingTextWithIcon positionStyle={{ top: "10px", right: "50px" }} />
      </div> */}
    </section>
  );
};

export default JoinUs;
