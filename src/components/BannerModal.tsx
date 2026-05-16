"use client";
import { useState } from "react";
import { FaTimes } from "react-icons/fa";
import Image from "next/image";
import bannerBK from "@/public/popper/ridgeway_plaza_grand_opening.webp";

const BannerModal: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  // useEffect(() => {
  //   const hasSeenBanner = sessionStorage.getItem("hasSeenBanner");
  //   if (!hasSeenBanner) {
  //     setIsVisible(true);
  //     sessionStorage.setItem("hasSeenBanner", "true"); // Set flag per tab session
  //   }
  //   // Lock the scroll when the modal is open
  //   if (isVisible) {
  //     document.body.style.overflow = "hidden"; // Disable scrolling
  //   } else {
  //     document.body.style.overflow = "auto"; // Enable scrolling
  //   }
  //   // Cleanup on unmount to avoid affecting the body overflow
  //   return () => {
  //     document.body.style.overflow = "auto";
  //   };
  // }, [isVisible]);

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
      <div className="overflow-auto">
        <div className="relative w-full max-w-3xl p-0 overflow-hidden text-center rounded-lg">
          <div className="relative w-full h-full p-5 md:p-10">
            <Image
              src={bannerBK}
              alt="Butt Karahi Banner"
              width={1000}
              height={1000}
              priority
              className="object-cover w-full h-full rounded-md"
            />
          </div>

          <button
            onClick={handleClose}
            className="absolute z-[100] p-2 text-white bg-transparent rounded-full top-5 right-5 md:-right-3 md:top-7 hover:text-primary-500 hover:bg-opacity-80"
            aria-label="Close"
          >
            <FaTimes size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BannerModal;
