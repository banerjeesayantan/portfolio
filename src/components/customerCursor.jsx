import React, { useState, useEffect } from "react";

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const moveHandle = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", moveHandle);

    return () => {
      window.removeEventListener("mousemove", moveHandle);
    };
  }, []);

  return (
    <>
      {/* Main Cloud Glow */}
      <div
        className="pointer-events-none fixed top-0 left-0 z-[9999]"
        style={{
          transform: `translate(${position.x - 60}px, ${position.y - 60}px)`,
        }}
      >
        {/* Outer Cloud */}
        <div className="absolute w-[120px] h-[120px] rounded-full bg-[#3b82f6]/12 blur-3xl" />

        {/* Middle Glow */}
        <div className="absolute left-4 top-4 w-[80px] h-[80px] rounded-full bg-[#6366f1]/18 blur-2xl" />

        {/* Core Glow */}
        <div className="absolute left-8 top-8 w-[40px] h-[40px] rounded-full bg-[#8b5cf6]/25 blur-xl" />
      </div>
    </>
  );
};

export default CustomCursor;