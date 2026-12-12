import { useState, useEffect, useRef } from "react";
import OverLaysMenu from "./overLaysMenu";
import Logo from "../assets/Logo.png";
import { FiMenu } from "react-icons/fi";

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [forceVisible, setForceVisible] = useState(false);
  const lastScrollY = useRef(0);
  const timerId = useRef(null);

  // Show navbar whenever #home section is in view
  useEffect(() => {
    const homeSection = document.querySelector("#home");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setForceVisible(true);
          setVisible(true);
        } else {
          setForceVisible(false);
        }
      },
      { threshold: 0.1 }
    );

    if (homeSection) observer.observe(homeSection);

    return () => {
      observer.disconnect();
    };
  }, []);

  // Hide/show navbar on scroll with auto-hide after 3s on scroll up
  useEffect(() => {
    const handleScroll = () => {
      if (forceVisible) {
        setVisible(true);
        return;
      }

      const currentScrollY = window.scrollY; // fix: was windowScrollY

      if (currentScrollY > lastScrollY.current) {
        // Scrolling down — hide navbar
        setVisible(false);
        if (timerId.current) clearTimeout(timerId.current);
      } else {
        // Scrolling up — show navbar, then hide after 3s
        setVisible(true);
        if (timerId.current) clearTimeout(timerId.current);
        timerId.current = setTimeout(() => { // fix: was `-` instead of `=`
          setVisible(false);
        }, 3000);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timerId.current) clearTimeout(timerId.current);
    };
  }, [forceVisible]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full flex items-center justify-between px-6 py-4 z-50 transition-transform duration-300 ${
          visible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        {/* Left - Logo */}
        <div className="flex items-center space-x-2">
          <img src={Logo} alt="Logo" className="h-10 w-auto" />
          <span className="text-2xl font-bold text-white hidden sm:block">
            Banerjee
          </span>
        </div>

        {/* Center - Menu Button */}
        <div className="lg:absolute lg:left-1/2 lg:-translate-x-1/2">
          <button
            onClick={() => setMenuOpen(true)}
            className="text-white text-3xl focus:outline-none"
            aria-label="Open Menu"
          >
            <FiMenu />
          </button>
        </div>

        {/* Right - Reach Out */}
        <div className="hidden lg:block">
          <a
            href="#contact"
            className="bg-linear-to-r from-pink-500 to-blue-500 text-white px-5 py-2 rounded-lg font-medium shadow-lg hover:opacity-90 transition-opacity duration-300"
          >
            Reach out
          </a>
        </div>
      </nav>

      <OverLaysMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
};

export default NavBar;