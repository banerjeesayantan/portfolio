import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const IntroAmations = ({ onFinish }) => {

  const greetings = useMemo(() => [
    "Hello",
    "नमस्ते",
    "Hola",
    "Bonjour",
    "Ciao",
    "Olá",
    "שלום",
    "Здравствуйте",
    "Merhaba",
    "Γειά",
    "Hej",
    "السلام عليكم",
    "你好",
    "こんにちは"
  ], []);

  const [Index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (Index < greetings.length - 1) {
      const id = setInterval(() => {
        setIndex((prev) => prev + 1);
      }, 180);

      return () => clearInterval(id);
    } else {
      // Was 1000ms — cut to 300ms so exit starts immediately after last greeting
      const t = setTimeout(() => setVisible(false), 300);
      return () => clearTimeout(t);
    }
  }, [Index, greetings.length]);

  return (
    <AnimatePresence onExitComplete={onFinish}>
      {visible && (
        <motion.div
          className="
            fixed inset-0 z-[9999]
            flex items-center justify-center
            bg-[#020817] text-white overflow-hidden 
            px-6 sm:px-10 md:px-16
          " // I change the BG black to [#020817]
          initial={{ y: 0 }}
          animate={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: {
              // Was 1.2s — cut to 0.65s, still smooth but snappy
              duration: 0.65,
              ease: [0.22, 1, 0.37, 1],
            },
          }}
        >
          <motion.h1
            key={Index}
            className="
              font-bold
              text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl
              tracking-tight
              text-center
            "
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.12 }}
          >
            {greetings[Index]}
          </motion.h1>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroAmations;