// BKLogo.tsx
import React from "react";
import Image from "next/image";
import { StaticImageData } from "next/image"; // Import StaticImageData

interface BKLogoProps {
  src: string | StaticImageData; // Update to accept both string and StaticImageData
  alt?: string; // Alternative text for the image, optional
  width?: number; // Width of the image, optional
  height?: number; // Height of the image, optional
  className?: string; // Additional classes for styling, optional
}

const BKLogo: React.FC<BKLogoProps> = ({
  src,
  alt = "Logo",
  width = 50,
  height = 40,
  className = "",
}) => {
  return (
    <div className={`${className}`}>
      <Image
        priority
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="object-contain w-full"
      />
    </div>
  );
};

export default BKLogo;
