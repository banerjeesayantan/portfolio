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

  useEffect(() => {
    const homeSection = document.querySelector("#hero");
    if (!homeSection) {
      setForceVisible(true);
      setVisible(true);
      return undefined;
    }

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
    observer.observe(homeSection);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (forceVisible || menuOpen) {
        setVisible(true);
        return;
      }
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY.current) {
        setVisible(false);
        if (timerId.current) clearTimeout(timerId.current);
      } else {
        setVisible(true);
        if (timerId.current) clearTimeout(timerId.current);
        timerId.current = setTimeout(() => setVisible(false), 3000);
      }
      lastScrollY.current = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timerId.current) clearTimeout(timerId.current);
    };
  }, [forceVisible, menuOpen]);

  return (
    <>
      <nav
        className={`fixed left-0 top-0 z-50 flex w-full items-center justify-between px-6 py-4 transition-transform duration-300 ${
          visible || menuOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <a href="/#hero" className="flex items-center space-x-2" aria-label="Go to homepage">
          <img src={Logo} alt="Sayantan Banerjee logo" className="h-12 w-auto object-contain" />
        </a>
        <div className="lg:absolute lg:left-1/2 lg:-translate-x-1/2">
          <button
            onClick={() => setMenuOpen(true)}
            className="text-3xl text-white transition hover:text-[#3B9EFF] focus:outline-none"
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            <FiMenu />
          </button>
        </div>
        <div className="hidden lg:block">
          <a
            href="/#contact"
            className="rounded-lg bg-gradient-to-r from-[#1877F2] to-[#3B9EFF] px-5 py-2 font-medium text-white shadow-lg transition hover:-translate-y-0.5 hover:opacity-90"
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
