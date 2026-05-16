import Image from "next/image";
import React, { useState, useRef, useEffect } from "react";
import { FcGoogle } from "react-icons/fc";

type Props = {
  name: string;
  avatarUrl?: string;
  content: string;
  rating: number;
  isVerified?: boolean;
  date: string;
  onTooltipToggle: (isOpen: boolean) => void; // Callback to notify parent
};

export default function CardTestimonial({
  name,
  avatarUrl,
  content,
  rating,
  date,
  onTooltipToggle,
}: Props) {
  const [isTruncated, setIsTruncated] = useState(false);
  const contentRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (contentRef.current) {
      setIsTruncated(
        contentRef.current.scrollHeight > contentRef.current.clientHeight
      );
    }
  }, [content]);

  // Trigger parent callback when tooltip opens/closes
  const handleMouseEnter = () => onTooltipToggle(true);
  const handleMouseLeave = () => onTooltipToggle(false);

  return (
    <div
      className="flex flex-col items-start p-4 bg-white rounded-lg shadow-md w-[90%] max-w-[300px] sm:w-[280px] lg:w-[350px] h-[300px] sm:h-[320px] lg:h-[300px] mx-auto text-left"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="flex items-center w-full">
        {avatarUrl ? (
          <Image
            className="object-cover w-10 h-10 rounded-full sm:w-12 sm:h-12"
            width={48}
            height={48}
            src={avatarUrl}
            priority
            alt={name}
          />
        ) : (
          <div className="flex items-center justify-center w-10 h-10 font-bold text-white bg-red-500 rounded-full sm:w-12 sm:h-12">
            {name.charAt(0).toUpperCase()}
          </div>
        )}

        <div className="ml-3 sm:ml-4">
          <p className="text-sm font-semibold text-neutral-900 sm:text-base">
            {name}
          </p>
          <p className="text-xs text-gray-500 sm:text-sm">{date}</p>
        </div>

        <div className="ml-auto">
          <FcGoogle className="w-5 h-5" />
        </div>
      </div>

      <div className="flex items-center mt-2 sm:mt-3">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`w-3 h-3 sm:w-4 sm:h-4 ${
              i < rating
                ? "text-yellow-500 fill-current"
                : "text-gray-300 fill-current"
            }`}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
          >
            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
          </svg>
        ))}
      </div>

      <p
        ref={contentRef}
        className="mt-3 text-sm text-gray-700 sm:text-base line-clamp-6"
        title={isTruncated ? content : ""}
      >
        {content}
      </p>
    </div>
  );
}
