import { motion, useMotionValue, useTransform } from "framer-motion";
import React, { ReactNode } from "react";

// Define props to include `children` so any content can be wrapped
interface AnimatedWrapperProps {
  children: ReactNode;
}

const AnimatedWrapper: React.FC<AnimatedWrapperProps> = ({ children }) => {
  // Define the rotate motion value
  const rotate = useMotionValue(0);

  // Transform scale based on rotation
  const scale = useTransform(rotate, [0, 270], [0, 1]);

  return (
    <div style={{ marginBottom: "50px" }}>
      <motion.div
        style={{
          height: "100px",
          width: "100px",
          borderRadius: "10px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          rotate, // Set rotate to dynamically animate rotation
          scale, // Tie scale transformation to rotation
        }}
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{
          ease: "easeInOut",
          duration: 4,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default AnimatedWrapper;
