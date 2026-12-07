import { motion } from "framer-motion";

const TAGS = { div: motion.div, li: motion.li, span: motion.span, section: motion.section };

/**
 * Reveals its children as they scroll into view. Used across the marketing
 * pages so sections arrive rather than simply being there.
 */
export default function Reveal({ children, as = "div", delay = 0, y = 22, className = "" }) {
  const Comp = TAGS[as] || motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Comp>
  );
}