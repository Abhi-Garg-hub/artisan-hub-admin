import { motion } from "framer-motion";

export default function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ x: 40, opacity: 0 }}   // page starts slightly right
      animate={{ x: 0, opacity: 1 }}    // slides into position
      exit={{ x: -40, opacity: 0 }}     // slides left when leaving
      transition={{ duration: 0.3 }}    // speed of animation
      style={{ width: "100%" }}
    >
      {children}
    </motion.div>
  );
}
