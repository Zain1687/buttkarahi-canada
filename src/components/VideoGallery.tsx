"use client";
import React, { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { paddingBot, paddingTop } from "@/utils/props";

type Props = {
  pb?: "md" | "xl";
  pt?: "md" | "xl";
};

const VideoGallery = ({ pb = "md", pt = "md" }: Props) => {
  const videosRef = useRef<Array<HTMLVideoElement | null>>([]);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const playVideo = (index: number) => {
      const video = videosRef.current[index];
      if (video) {
        video.play();
      }
    };

    const pauseVideo = (index: number) => {
      const video = videosRef.current[index];
      if (video) {
        video.pause();
        video.currentTime = 0; // Reset video
      }
    };

    const handleVideoEnd = () => {
      if (hoveredIndex === null) {
        const nextIndex =
          currentVideoIndex + 1 < videosRef.current.length
            ? currentVideoIndex + 1
            : 0; // Loop back to the first video
        setCurrentVideoIndex(nextIndex);
      }
    };

    const currentVideos = [...videosRef.current]; // Store the current ref array in a variable

    if (hoveredIndex === null) {
      playVideo(currentVideoIndex);
      const currentVideo = currentVideos[currentVideoIndex];
      currentVideo?.addEventListener("ended", handleVideoEnd);
    } else {
      currentVideos.forEach((_, index) => {
        if (index !== hoveredIndex) {
          pauseVideo(index);
        }
      });
    }

    // Cleanup function using the stored variable
    return () => {
      currentVideos.forEach((video) => {
        video?.removeEventListener("ended", handleVideoEnd);
      });
    };
  }, [currentVideoIndex, hoveredIndex]);

  const handleMouseEnter = (index: number) => {
    setHoveredIndex(index); // Set the hovered video index
    videosRef.current.forEach((video, idx) => {
      if (idx !== index) {
        video?.pause(); // Pause other videos
      }
    });
    const hoveredVideo = videosRef.current[index];
    if (hoveredVideo) {
      hoveredVideo.play(); // Play hovered video
    }
  };

  const handleMouseLeave = (index: number) => {
    setHoveredIndex(null); // Clear hover state
    const hoveredVideo = videosRef.current[index];
    if (hoveredVideo) {
      hoveredVideo.pause();
      hoveredVideo.currentTime = 0; // Reset video
    }
  };

  const videoData = [
    {
      src: "/video/Catering.mp4",
      title: "Taste the Tradition",
    },
    {
      src: "/video/FamilyGathering2.0.mp4",
      title: "Family-Friendly Dining",
    },
    {
      src: "/video/Wedding.mp4",
      title: "Wedding Season",
    },
  ];

  return (
    <section
      id="Menu"
      className={clsx(
        "bg-neutral-900 relative",
        paddingTop[pt],
        paddingBot[pb]
      )}
    >
      <div className="container relative flex flex-col min-h-screen p-0 sm:p-6">
        <div className="max-w-screen-xl py-4 mx-auto">
          <h1 className="relative mb-4 text-5xl font-bold text-center font-brush text-neutral-900">
            <span className="relative z-10 text-primary-500">
              Party Buffet Menu
            </span>
          </h1>
          <p className="text-base">
            Welcome to Butt Karahi’s Party Buffet Menu where tradition meets
            flavor! We are thrilled to offer a vibrant selection of dishes
            crafted with love and packed with zest. Our menu is a true
            celebration of traditional recipes that have been passed down
            through generations, all designed with your dining experience in
            mind.
          </p>
          <h2 className="relative mt-8 text-3xl font-bold font-brush text-neutral-900">
            <span className="relative z-10 mb-3 text-primary-500">
              Taste the Tradition
            </span>
          </h2>
          <p className="text-base">
            At Butt Karahi, we believe that great food begins with fresh,
            high-quality ingredients. That’s why all our meats are sourced from
            trusted suppliers who provide only the finest 100% halal meat. We
            take pride in celebrating the rich flavors and culinary traditions
            of our heritage, ensuring every bite is a journey into the heart of
            authentic cuisine.
          </p>
          <h2 className="relative mt-8 text-3xl font-bold font-brush text-neutral-900">
            <span className="relative z-10 mb-3 text-primary-500">
              Family-Friendly Dining
            </span>
          </h2>
          <p className="text-base">
            Gather your loved ones and indulge in our family-friendly dining
            options! We understand the importance of creating meals that
            everyone can enjoy together. Our dishes are perfect for any
            gathering, whether it’s a casual family get-together, a birthday
            celebration, or a grand event. Each of our offerings is designed not
            only to satisfy your taste buds but also to bring a smile to the
            faces of your family and friends.
          </p>
          <h2 className="relative mt-8 text-3xl font-bold font-brush text-neutral-900">
            <span className="relative z-10 mb-3 text-primary-500">
              Wedding Season
            </span>
          </h2>
          <p className="text-base">
            Make your wedding celebration extraordinary with Butt Karahi’s
            authentic, mouthwatering dishes. Crafted with the finest halal
            ingredients, our food brings bold flavors and tradition to your
            special day. Whether it&apos;s an intimate gathering or a lavish
            affair, let us elevate your wedding feast and create unforgettable
            moments with every bite.
          </p>

          <div className="grid gap-6 mx-4 mt-8 sm:grid-cols-2 lg:grid-cols-3">
            {videoData.map((video, index) => (
              <div
                key={index}
                className="relative w-full group"
                onMouseEnter={() => handleMouseEnter(index)}
                onMouseLeave={() => handleMouseLeave(index)}
              >
                <div className="overflow-hidden transition-all duration-300 transform rounded-lg shadow-lg wrap-video group-hover:scale-105">
                  <video
                    ref={(el) => (videosRef.current[index] = el)}
                    className="object-cover w-full h-80 bg-black sm:h-96 md:h-[400px] lg:h-[480px]"
                    loop={false}
                    muted
                    playsInline
                  >
                    <source src={video.src} type="video/mp4" />
                  </video>
                </div>
                <div className="grid grid-cols-4 gap-4 pt-4">
                  <p className="flex justify-center col-span-4 text-base font-bold text-primary-500">
                    {video.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoGallery;
