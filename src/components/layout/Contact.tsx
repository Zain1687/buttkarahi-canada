"use client";
import React from "react";
import SocialLink from "@/components/ui/SocialLink";
import Link from "next/link";
import ScrollAnimated from "./ScrollAnimated";
import Mississauga from "@/public/locations/Location1.webp";
import Pickering from "@/public/locations/Location2.jpg";
import Ridgeway from "@/public/locations/LM.jpg";
import { LOCATIONS } from "@/data/locations";
import Image from "next/image";

export default function Contact() {
  return (
    <section id="Contact" className="bg-neutral-900">
      <ScrollAnimated className="container container--sm">
        <div className="lg:flex lg:items-center lg:-mx-6">
          <section className="bg-neutral-900 py-section">
            <div className="items-center max-w-screen-xl gap-16 px-4 py-8 mx-auto lg:grid lg:grid-cols-2 lg:py-16 lg:px-6">
              {/* Contact Information */}
              <div className="font-light text-gray-400 sm:text-lg">
                <p className="mt-4">
                  Whether you&apos;re planning a visit or a big event, our team
                  is ready to bring you the best of Pakistan&apos;s culinary
                  traditions.
                </p>

                <address className="flex flex-col items-center mt-6 space-y-8 lg:items-start lg:mt-8">
                  {LOCATIONS.map((location) => (
                    <div key={location.id} className="flex flex-col gap-2">
                      <div className="flex items-start gap-2">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="hidden w-6 h-6 lg:block text-primary-500"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>

                        <div className="flex flex-col text-center lg:text-left">
                          {location.addressLines.map((line, idx) => (
                            <span key={idx} className="truncate w-72 text-neutral-400">
                              {line}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-5 h-5 text-primary-500"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                          />
                        </svg>
                        <Link className="truncate text-neutral-400" href={location.phoneHref}>
                          {location.phoneDisplay}
                        </Link>
                      </div>
                    </div>
                  ))}
                </address>

                {/* Social Links */}
                <section className="mt-6">
                  <p className="mb-2 text-center lg:text-left text-neutral-300 text-bold">
                    Follow us
                  </p>
                  <div className="flex items-center justify-center gap-2 lg:justify-start">
                    <SocialLink
                      variant="facebook"
                      url="https://www.facebook.com/buttkarahica/"
                    />
                    <SocialLink
                      variant="instagram"
                      url="https://www.instagram.com/buttkarahicanada/"
                    />
                    <SocialLink
                      variant="tiktok"
                      url="https://www.tiktok.com/@buttkarahicanada"
                    />
                    <SocialLink
                      variant="yelp"
                      url="https://www.yelp.ca/biz/butt-karahi-mississauga?utm_source=ishare"
                    />
                  </div>
                </section>
              </div>

              {/* Branch Images */}
              <div className="grid grid-cols-2 gap-6 mt-8 lg:grid-cols-3">
                {/* Mississauga Branch Image */}
                <div className="relative overflow-hidden rounded-lg shadow-lg group">
                  <Image
                    width={284}
                    priority
                    height={434}
                    className="object-contain w-full h-full"
                    src={Mississauga}
                    alt="Mississauga Branch"
                  />
                  {/* Overlay Text */}
                  <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center w-full px-4 py-2 text-white transition-opacity bg-black opacity-0 bg-opacity-70 group-hover:opacity-100">
                    Mississauga Branch
                  </div>
                </div>

                {/* Pickering Branch Image */}
                <div className="relative overflow-hidden rounded-lg shadow-lg group">
                  <Image
                    width={284}
                    priority
                    height={434}
                    className="object-contain w-full h-full"
                    src={Pickering}
                    alt="Pickering Branch"
                  />
                  {/* Overlay Text */}
                  <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center w-full px-4 py-2 text-white transition-opacity bg-black opacity-0 bg-opacity-70 group-hover:opacity-100">
                    Pickering Branch
                  </div>
                </div>

                {/* Ridgeway Plaza Branch Image */}
                <div className="relative overflow-hidden rounded-lg shadow-lg group">
                  <Image
                    width={284}
                    priority
                    height={434}
                    className="object-contain w-full h-full"
                    src={Ridgeway}
                    alt="Ridgeway Plaza Branch"
                  />
                  <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center w-full px-4 py-2 text-white transition-opacity bg-black opacity-0 bg-opacity-70 group-hover:opacity-100">
                    Ridgeway Plaza Branch
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </ScrollAnimated>
    </section>
  );
}
