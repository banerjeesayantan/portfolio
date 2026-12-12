import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiX } from "react-icons/fi";

const NAV_ITEMS = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Testimonials",
  "Contact",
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
          className="fixed inset-0 flex items-center justify-center z-50"
          initial={{ clipPath: `circle(0% at ${origin})` }}
          animate={{ clipPath: `circle(150% at ${origin})` }}
          exit={{ clipPath: `circle(0% at ${origin})` }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          style={{ backgroundColor: "rgba(2, 8, 23, 0.98)" }}  //Black if you need : rgba(0, 0, 0, 0.95)
        >
          {/* Close Button - fixed to top-right of viewport */}
          <button
            onClick={onClose}
            className="fixed top-6 right-6 text-white text-3xl focus:outline-none"
            aria-label="Close Menu"
          >
            <FiX />
          </button>

          {/* Menu Items */}
          <ul className="space-y-6 text-center">
            {NAV_ITEMS.map((item, index) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.05 + index * 0.07 }}
                className="text-white text-2xl"
              >
                <a
                  href={item === "Home" ? "#hero" : `#${item.toLowerCase()}`}
                  onClick={(event) => {
                    onClose();
                    if (item === "Home") {
                      event.preventDefault();
                      document.querySelector("#hero")?.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                      window.history.replaceState(null, "", "#hero");
                    }
                  }}
                  className="hover:text-gray-300 transition"
                >
                  {item}
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default OverLaysMenu;