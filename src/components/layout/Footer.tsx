"use client";
import Link from "next/link";
import clsx from "clsx";
import React from "react";
import logobk from "@/public/LogoV2.png";
import BKLogo from "../svg/BKLogo";
import { usePathname } from "next/navigation";
import SocialLink from "../ui/SocialLink";
import Times from "./Times";
import { LOCATIONS } from "@/data/locations";

const links = [
  { id: 0, title: "Home", path: "/" },
  { id: 1, title: "Menu", path: "/new-menu" },
  { id: 4, title: "Ramadan Menu", path: "/ramadan-menu" },
  { id: 2, title: "Buffet Menu", path: "/party-buffet-menu" },
  { id: 3, title: "Tray Menu", path: "/tray-menu" },
  { id: 5, title: "About Us", path: "/about-us" },
  { id: 6, title: "Contact Us", path: "/contact-us" },
  // { id: 6, title: "Full Menu", path: "/full-menu" },
];

export default function Footer() {
  const pathname = usePathname();
  const [activeBranchId, setActiveBranchId] = React.useState<
    (typeof LOCATIONS)[number]["id"]
  >(LOCATIONS[0]?.id ?? "mississauga");
  const activeBranch =
    LOCATIONS.find((location) => location.id === activeBranchId) ?? LOCATIONS[0];

  return (
    <>
      <footer id="Footer" className="pt-6 bg-neutral-900">
        <div className="py-4 text-gray-400 ">
          <div className="container px-4 mx-auto">
            <div className="flex flex-wrap justify-between -mx-4">
              <div className="w-full px-4 my-4 xl:w-1/5">
                <Link href="/" className="block w-56 mb-4">
                  <div className="flex items-center justify-between w-full">
                    <BKLogo
                      src={logobk}
                      alt="Butt Karahi Logo"
                      className="w-12 h-10 mb-8"
                    />
                    <span className="flex gap-1 text-2xl font-semibold text-neutral-100">
                      <span className="text-white font-brush">Butt </span>
                      <span className="text-primary-500 font-brush">
                        Karahi
                      </span>
                    </span>
                  </div>
                </Link>
                <p className="text-justify">
                  Butt Karahi started its operation back in 1979 at Lahore, won
                  peoples hearts with its authentic taste. And over the years,
                  grew it internationally as a brand oozing rich flavors of
                  Pakistani cuisine and a vivid tradition of the Punjabi
                  culture.
                </p>
                <div className="mt-3">
                  <h2 className="inline-block mt-4 text-2xl border-b-4 border-primary-500">
                    Connect With Us
                  </h2>
                </div>
                <div className="flex items-center justify-start gap-2 lg:justify-start">
                  <SocialLink
                    variant="facebook"
                    aria-label="Butt Karahi on Facebook"
                    url="https://www.facebook.com/buttkarahica/"
                  />
                  <SocialLink
                    aria-label="Butt Karahi on Instagram"
                    variant="instagram"
                    url="https://www.instagram.com/buttkarahicanada/"
                  />
                  <SocialLink
                    aria-label="Butt Karahi on Tiktok"
                    variant="tiktok"
                    url="https://www.tiktok.com/@buttkarahicanada"
                  />
                  <SocialLink
                    aria-label="Butt Karahi on Yelp"
                    variant="yelp"
                    url="https://www.yelp.ca/biz/butt-karahi-mississauga?utm_source=ishare"
                  />
                </div>
              </div>

              <div className="w-full px-4 my-4 sm:w-auto">
                <div>
                  <h2 className="inline-block pb-4 mb-4 text-2xl border-b-4 border-primary-500">
                    Company
                  </h2>
                </div>
                <ul className="leading-8">
                  {links.map(({ id, title, path }) => (
                    <li key={id}>
                      <Link
                        href={path}
                        className={clsx(
                          "relative my-2 transition-colors duration-300 transform md:mx-4 md:my-0 whitespace-nowrap",
                          pathname === path
                            ? "text-primary-400"
                            : "text-neutral-200 hover:text-primary-400",
                        )}
                      >
                        {title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="w-full px-2 my-4 sm:w-auto">
                <div>
                  <h2 className="inline-block pb-4 mb-4 text-2xl border-b-4 border-primary-500">
                    Contact us
                  </h2>
                </div>
                <ul className="leading-8 space-y-4">
                  {LOCATIONS.map((location) => (
                    <li key={location.id}>
                      <address className="flex flex-col items-start space-y-2">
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
                          <div className="flex flex-col gap-2">
                            <a
                              href={location.mapUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="truncate w-72 text-neutral-400 hover:underline"
                            >
                              <span className="block">
                                {location.addressLines[0]}
                              </span>
                              <span className="block">
                                {location.addressLines[1]}
                              </span>
                            </a>
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-2">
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
                          <Link
                            className="truncate text-neutral-400"
                            href={location.phoneHref}
                          >
                            {location.phoneDisplay}
                          </Link>
                        </div>
                        {location?.whatappDisplay && (
                          <div className="flex items-center justify-start gap-2">
                            {/* WhatsApp Icon */}
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="w-5 h-5 text-green-500"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                            >
                              <path d="M20.52 3.48A11.82 11.82 0 0012.04 0C5.42 0 .04 5.38.04 12c0 2.11.55 4.18 1.59 6L0 24l6.2-1.62A11.9 11.9 0 0012.04 24C18.66 24 24 18.62 24 12a11.82 11.82 0 00-3.48-8.52zM12.04 21.86c-1.78 0-3.53-.48-5.06-1.38l-.36-.21-3.68.96.98-3.58-.23-.37a9.83 9.83 0 01-1.52-5.27c0-5.45 4.44-9.89 9.89-9.89a9.83 9.83 0 017 2.89 9.83 9.83 0 012.89 7c0 5.45-4.44 9.85-9.91 9.85zm5.45-7.45c-.3-.15-1.77-.87-2.05-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.96 1.17-.18.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.46-.88-.78-1.47-1.74-1.64-2.04-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.68-1.63-.93-2.23-.24-.58-.48-.5-.68-.51h-.58c-.2 0-.52.07-.8.37-.28.3-1.05 1.03-1.05 2.52s1.08 2.93 1.23 3.13c.15.2 2.12 3.23 5.14 4.53.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.08-.12-.28-.2-.58-.35z" />
                            </svg>

                            {/* WhatsApp Link */}
                            <Link
                              className="truncate text-neutral-400"
                              href={location.whatsappHref}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {location.whatappDisplay}
                            </Link>
                          </div>
                        )}
                      </address>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="w-full px-4 my-4 sm:w-auto xl:w-1/5">
                <div>
                  <h2 className="inline-block pb-4 text-2xl font-semibold border-b-4 border-primary-500">
                    Opening Hours
                  </h2>
                </div>
                <div className="mt-4">
                  <div className="flex flex-wrap gap-2">
                    {LOCATIONS.map((location) => (
                      <button
                        key={location.id}
                        type="button"
                        aria-pressed={activeBranchId === location.id}
                        onClick={() => setActiveBranchId(location.id)}
                        className={clsx(
                          "rounded-full px-3 py-1 text-xs font-semibold border transition",
                          activeBranchId === location.id
                            ? "bg-primary-500 text-neutral-900 border-primary-500"
                            : "bg-transparent text-neutral-200 border-neutral-600 hover:border-primary-500 hover:text-primary-400"
                        )}
                      >
                        {location.name}
                      </button>
                    ))}
                  </div>
                </div>
                {activeBranch && (
                  <p className="mt-3 text-sm font-semibold text-primary-500">
                    {activeBranch.name}
                  </p>
                )}
                <Times hours={activeBranch?.hours} />
              </div>
            </div>
          </div>
        </div>
        <div className="py-4 text-gray-100 bg-primary-500">
          <div className="container px-4 mx-auto">
            <div className="flex flex-wrap justify-center -mx-4">
              <div className="w-full px-4 text-center sm:w-auto sm:text-left">
                Copyright © 2020
                {new Date().getFullYear() > 2020 && (
                  <span className="mx-2">- {new Date().getFullYear()}</span> // Adding margin between year and Digirun
                )}
                <span>Digirun. All Rights Reserved.</span>
              </div>

              {/* <div className="w-full px-4 text-center sm:w-auto sm:text-left">
                Made with ❤️ by Digirun.
              </div> */}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
