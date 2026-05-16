"use client";
import React from "react";
import Animated from "./layout/Animated";
import Times from "./layout/Times";
import { LOCATIONS } from "@/data/locations";

const OpeningHours = () => {
  const mississauga = LOCATIONS.find(
    (location) => location.id === "mississauga"
  );
  const pickering = LOCATIONS.find((location) => location.id === "pickering");
  const ridgeway = LOCATIONS.find((location) => location.id === "ridgeway");

  const formatAddress = (lines: string[] | undefined, fallback: string) => {
    if (!lines || lines.length === 0) {
      return fallback;
    }

    const cleaned = lines.map((line) => line.trim().replace(/,$/, ""));
    return cleaned.join(", ");
  };

  return (
    <>
      <section id="Contact" className="bg-neutral-900 py-section">
        <div className="px-4 py-16 mx-auto max-w-7xl sm:px-6 lg:py-20 lg:px-8">
          <div className="max-w-2xl mx-auto text-center lg:max-w-4xl">
            <h1 className="relative mb-8 text-5xl font-bold text-center font-brush text-neutral-900">
              <span className="relative z-10 mb-3 text-primary-500">
                {" "}
                {mississauga?.visitTitle ?? "Visit Our Mississauga Branch"}
              </span>
            </h1>
            <Animated as="p" delay={0.6} variant="top-sm">
              {mississauga?.visitSubtitle ??
                "Experience Fine Dining at Our Mississauga Location"}
            </Animated>
          </div>
          <div className="mt-16 lg:mt-20">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="overflow-hidden rounded-lg">
                <iframe
                  className="w-full"
                  src={
                    mississauga?.mapEmbedUrl ??
                    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2892.9565464251373!2d-79.68494002337489!3d43.52409886077054!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b43a539c2bb65%3A0xf9f4bd467646b074!2s3015%20Winston%20Churchill%20Blvd%2C%20Mississauga%2C%20ON%20L5L%202V8%2C%20Canada!5e0!3m2!1sen!2s!4v1767881811604!5m2!1sen!2s"
                  }
                  width="800"
                  height="600"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
              <div>
                <div className="max-w-full mx-auto overflow-hidden rounded-lg">
                  <div className="py-4 ">
                    <h3 className="text-lg font-medium text-primary-500">
                      Our Address
                    </h3>
                    <p className="mt-1 ">
                      {formatAddress(
                        mississauga?.addressLines,
                        "3015 Winston Churchill Blvd, Mississauga, ON L5L 2V8, Canada"
                      )}
                    </p>
                  </div>
                  <Times hours={mississauga?.hours} />

                  <div className="py-4 mt-2 border-t border-primary-500">
                    <h3 className="text-lg font-medium text-primary-500">
                      {mississauga?.name
                        ? `${mississauga.name} Branch`
                        : "Mississauga Branch"}
                    </h3>
                    <p className="mt-1">
                      Phone: {mississauga?.phoneDisplay ?? "+1 416-494-5477"}
                    </p>
                    <p className="mt-1">
                      WhatsApp: {mississauga?.whatappDisplay ?? "+1 (416) 527-4145"}
                    </p>
                    {/* <h3 className="text-lg font-medium text-primary-500">
                      Pickering Branch
                    </h3>
                    <p className="mt-1">Phone: +1 905-839-0002</p> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="Contact" className="bg-neutral-900 py-section">
        <div className="px-4 py-16 mx-auto max-w-7xl sm:px-6 lg:py-20 lg:px-8">
          <div className="max-w-2xl mx-auto text-center lg:max-w-4xl">
            <h2 className="relative mb-8 text-5xl font-bold text-center font-brush text-neutral-900">
              <span className="relative z-10 mb-3 text-primary-500">
                {" "}
                {pickering?.visitTitle ?? "Find Us at Our Pickering Branch"}
              </span>
            </h2>
            {/* <h2 className="relative mb-8 text-5xl font-bold text-center font-brush text-neutral-900">
              <span className="relative z-10 mb-3 text-primary-500">
                {" "}
                (Coming Soon)
              </span>
            </h2> */}
            <Animated as="p" delay={0.6} variant="top-sm">
              {pickering?.visitSubtitle ?? "Enjoy a Delicious Meal in Pickering"}
            </Animated>
          </div>
          <div className="mt-16 lg:mt-20">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div>
                <div className="max-w-full mx-auto overflow-hidden rounded-lg">
                  <div className="py-4 ">
                    <h3 className="text-lg font-medium text-primary-500">
                      Our Address
                    </h3>
                    <p className="mt-1 ">
                      {formatAddress(
                        pickering?.addressLines,
                        "820 Kingston Rd Pickering, ON L1V 1A8, Canada"
                      )}
                    </p>
                  </div>
                  <Times hours={pickering?.hours} />
                  <div className="py-4 mt-2 border-t border-primary-500">
                    <h3 className="text-lg font-medium text-primary-500">
                      Contact
                    </h3>
                    <p className="mt-1 ">
                      Phone: {pickering?.phoneDisplay ?? "+1 905-839-0002"}
                    </p>
                    <p className="mt-1">
                      WhatsApp: {pickering?.whatappDisplay ?? "+1 (416) 550-1261"}
                    </p>
                  </div>
                </div>
              </div>
              <div className="overflow-hidden rounded-lg">
                <iframe
                  className="w-full"
                  src={
                    pickering?.mapEmbedUrl ??
                    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2878.5897450486614!2d-79.11400852336303!3d43.822868441440015!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4d935665d8b03%3A0xf6e7b188f339621e!2s820%20Kingston%20Rd%2C%20Pickering%2C%20ON%20L1V%201A8%2C%20Canada!5e0!3m2!1sen!2s!4v1767881990474!5m2!1sen!2s"
                  }
                  width="800"
                  height="600"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="RidgewayPlaza" className="bg-neutral-900 py-section">
        <div className="px-4 py-16 mx-auto max-w-7xl sm:px-6 lg:py-20 lg:px-8">
          <div className="max-w-2xl mx-auto text-center lg:max-w-4xl">
            <h1 className="relative mb-8 text-5xl font-bold text-center font-brush text-neutral-900">
              <span className="relative z-10 mb-3 text-primary-500">
                {" "}
                {ridgeway?.visitTitle ?? "Visit Our Ridgeway Plaza Branch"}
              </span>
            </h1>
            <Animated as="p" delay={0.6} variant="top-sm">
              {ridgeway?.visitSubtitle ??
                "Experience Fine Dining at Our Ridgeway Plaza Location"}
            </Animated>
          </div>
          <div className="mt-16 lg:mt-20">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="overflow-hidden rounded-lg">
                <iframe
                  className="w-full"
                  src={
                    ridgeway?.mapEmbedUrl ??
                    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2892.380742686013!2d-79.73324122382934!3d43.53610467110782!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b427259053fd7%3A0xe4e8a4b9e36016b5!2s3960%20Eglinton%20Ave%20W%20%2315%2C%20Mississauga%2C%20ON%20L5M%202R9%2C%20Canada!5e0!3m2!1sen!2s!4v1767882161420!5m2!1sen!2s"
                  }
                  width="800"
                  height="600"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
              <div>
                <div className="max-w-full mx-auto overflow-hidden rounded-lg">
                  <div className="py-4 ">
                    <h3 className="text-lg font-medium text-primary-500">
                      Our Address
                    </h3>
                    <p className="mt-1 ">
                      {formatAddress(
                        ridgeway?.addressLines,
                        "3015 Winston Churchill Blvd, Mississauga, ON L5L 2V8, Canada"
                      )}
                    </p>
                  </div>
                  <Times hours={ridgeway?.hours} />

                  <div className="py-4 mt-2 border-t border-primary-500">
                    <h3 className="text-lg font-medium text-primary-500">
                      {ridgeway?.name
                        ? `${ridgeway.name} Branch`
                        : "Mississauga Branch"}
                    </h3>
                    <p className="mt-1">
                      Phone: {ridgeway?.phoneDisplay ?? "+1 416-494-5477"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default OpeningHours;
