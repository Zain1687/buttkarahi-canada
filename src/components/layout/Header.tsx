"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import clsx from "clsx";
import { usePathname } from "next/navigation";
import Hamburger from "../ui/Hamburger";
import logobk from "@/public/LogoV2.png";
import BKLogo from "../svg/BKLogo";

const links = [
  { id: 0, title: "Home", path: "/" },
  { id: 1, title: "Menu", path: "/new-menu" },
  { id: 4, title: "Ramadan Menu", path: "/ramadan-menu" },
  { id: 2, title: "Tray Menu", path: "/tray-menu" },
  { id: 3, title: "Buffet Menu", path: "/party-buffet-menu" },
  { id: 5, title: "About Us", path: "/about-us" },
  { id: 6, title: "Contact Us", path: "/contact-us" },
  // { id: 6, title: "Full Menu", path: "/full-menu" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHomepage = pathname === "/";

  useEffect(() => {
    const toggleOverflowHidden = (shouldHide: boolean) => {
      const action = shouldHide ? "add" : "remove";
      document.body.classList[action]("overflow-hidden");
      document.documentElement.classList[action]("overflow-hidden");
    };

    toggleOverflowHidden(isMenuOpen);

    return () => toggleOverflowHidden(false);
  }, [isMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header>
      <div
        className={clsx(
          isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible",
          "transition absolute w-full h-full bg-black/50",
        )}
        onClick={() => setIsMenuOpen(false)}
      ></div>
      <nav
        id="Header"
        className={clsx(
          "z-40 w-full transition",
          isHomepage &&
            (isScrolled || isMenuOpen ? "bg-neutral-900" : "bg-neutral-900/60"),
          isHomepage ? "fixed top-0" : "sticky top-0 bg-neutral-900",
        )}
      >
        <div className="container">
          <div className="w-full py-5 mx-auto lg:flex md:justify-between md:items-center">
            <div className="flex items-center justify-between w-full">
              <Link
                href="/"
                className="flex items-center justify-center gap-2 text-2xl font-semibold text-neutral-100"
                aria-label="Butt Karahi Homepage"
              >
                <BKLogo
                  src={logobk}
                  alt="Butt Karahi Logo"
                  className="w-12 h-10 mb-6"
                />
                <span className="flex gap-1">
                  <span className="text-white font-brush">Butt </span>
                  <span className="text-primary-500 font-brush">Karahi</span>
                </span>
              </Link>
              <Hamburger
                isOpen={isMenuOpen}
                setIsOpen={setIsMenuOpen}
                aria-expanded={isMenuOpen}
                aria-label="Toggle navigation menu"
              />
            </div>
            <div
              className={clsx(
                isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible",
                "lg:visible transition absolute inset-x-0 z-20 w-full px-6 py-4 duration-300 ease-in-out bg-neutral-900 lg:mt-0 lg:p-0 lg:top-0 lg:relative lg:bg-transparent lg:w-auto lg:opacity-100 lg:translate-x-0 lg:flex lg:items-center",
              )}
            >
              <div className="flex flex-col items-center gap-8 lg:flex-row lg:mx-6">
                {links.map(({ id, title, path }) => (
                  <Link
                    key={id}
                    onClick={() => setIsMenuOpen(false)}
                    className={clsx(
                      "relative my-2 transition-colors duration-300 transform md:mx-4 md:my-0 whitespace-nowrap",
                      pathname == path
                        ? "text-primary-400"
                        : "text-neutral-200 hover:text-primary-400",
                    )}
                    href={path}
                    aria-current={pathname === path ? "page" : undefined}
                  >
                    {title}
                    {pathname == path && (
                      <div className="absolute w-5 h-[3px] -translate-x-1/2 rounded-custom -bottom-2 left-1/2 bg-primary-400"></div>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
