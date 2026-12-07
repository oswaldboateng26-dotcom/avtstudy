import { motion, useScroll, useSpring } from "framer-motion";

/** A thin progress line along the bottom of the viewport as the page is read. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed bottom-0 left-0 z-50 h-1 w-full origin-left bg-primary"
    />
  );
}