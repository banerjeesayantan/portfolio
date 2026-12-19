import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiX, FiArrowUpRight } from "react-icons/fi";

const NAV_ITEMS = [
  { label: "Home", href: "/#hero" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Contact", href: "/#contact" },
];

const OverLaysMenu = ({ isOpen, onClose }) => {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" && window.innerWidth < 1024
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const origin = isMobile ? "95% 8%" : "50% 8%";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center"
          initial={{ clipPath: `circle(0% at ${origin})` }}
          animate={{ clipPath: `circle(150% at ${origin})` }}
          exit={{ clipPath: `circle(0% at ${origin})` }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          style={{ backgroundColor: "rgba(2, 8, 23, 0.98)" }}
        >
          <button
            onClick={onClose}
            className="fixed right-6 top-6 text-3xl text-white transition hover:text-[#3B9EFF]"
            aria-label="Close menu"
          >
            <FiX />
          </button>

          <nav aria-label="Main navigation">
            <ul className="space-y-5 text-center sm:space-y-6">
              {NAV_ITEMS.map((item, index) => (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.05 + index * 0.06 }}
                  className="text-2xl font-medium text-white sm:text-3xl"
                >
                  <a
                    href={item.href}
                    onClick={onClose}
                    className="transition hover:text-[#3B9EFF]"
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.53 }}
              >
                <a
                  href="/services"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#3B9EFF]/40 bg-[#1877F2]/10 px-6 py-3 text-lg font-semibold text-[#A8C4F0] transition hover:border-[#3B9EFF] hover:bg-[#1877F2]/20 hover:text-white"
                >
                  Services <FiArrowUpRight />
                </a>
              </motion.li>
            </ul>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default OverLaysMenu;
