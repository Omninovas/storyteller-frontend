import { container } from "data/animation";
import { motion } from "framer-motion";
import React from "react";

interface PageContainerProps {
  children: React.ReactNode;
  fw?: boolean;
}

export default function PageContainer({ children, fw }: PageContainerProps) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={container}
      className={`${fw ? "container-fluid" : "container"}`}
    >
      {children}
    </motion.div>
  );
}
