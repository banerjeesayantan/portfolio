import React, { useRef, useEffect, useState } from "react";
import { motion, useMotionValue } from "framer-motion";
 
import { FaReact } from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiFastapi,
  SiPython,
  SiDocker,
  SiMongodb,
  SiPostgresql,
  SiCplusplus,
} from "react-icons/si";
import { DiNodejsSmall, DiRedis } from "react-icons/di";
 
const Skills = () => {
  const skills = [
    { icon: <DiNodejsSmall />, name: "Node.js" },
    { icon: <SiPython />, name: "Python" },
    { icon: <SiCplusplus />, name: "C++" },
    { icon: <SiFastapi />, name: "FastAPI" },
    { icon: <FaReact />, name: "React" },
    { icon: <SiNextdotjs />, name: "Next.js" },
    { icon: <SiTailwindcss />, name: "Tailwind CSS" },
    { icon: <SiDocker />, name: "Docker" },
    { icon: <SiMongodb />, name: "MongoDB" },
    { icon: <SiPostgresql />, name: "PostgreSQL" },
    { icon: <DiRedis />, name: "Redis" },
  ];
 
  const repeated = [...skills, ...skills];
 
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const touchy = useRef(null);
 
  const [active, setActive] = useState(false);
  const [dir, setDir] = useState(1);
 
  const x = useMotionValue(0);
 
  // Intersection Observer
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
 
    const io = new IntersectionObserver(
      ([entry]) => {
        setActive(entry.isIntersecting && entry.intersectionRatio > 0.1);
      },
      { threshold: [0.1] }
    );
 
    io.observe(el);
    return () => io.disconnect();
  }, []);
 
  // Wheel + Touch Controls
  useEffect(() => {
    if (!active) return;
 
    const onWheel = (e) => {
      setDir(e.deltaY > 0 ? -1 : 1);
    };
 
    const onTouchStart = (e) => {
      touchy.current = e.touches[0].clientY;
    };
 
    const onTouchMove = (e) => {
      if (touchy.current == null) return;
      const currentY = e.touches[0].clientY;
      const delta = currentY - touchy.current;
      setDir(delta > 0 ? 1 : -1);
      touchy.current = currentY;
    };
 
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
 
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [active]);
 
  // Animation Loop
  useEffect(() => {
    let id;
    let last = performance.now();
    const SPEED = 80;
 
    const tick = (now) => {
      const dt = (now - last) / 1000;
      last = now;
 
      let next = x.get() + SPEED * dir * dt;
      const loop = trackRef.current?.scrollWidth / 2 || 0;
 
      if (loop) {
        if (next <= -loop) next += loop;
        if (next >= 0) next -= loop;
      }
 
      x.set(next);
      id = requestAnimationFrame(tick);
    };
 
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [dir, x]);
 
  return (
    <section
      id="skills"
      ref={sectionRef}
      className="w-full py-16 flex flex-col items-center justify-center relative text-white"
      style={{ backgroundColor: "#09142E" }}
    >
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/4 left-8 w-[300px] h-[300px] rounded-full opacity-20 blur-[120px] animate-pulse"
          style={{ background: "radial-gradient(circle, rgba(28,216,210,0.7) 0%, rgba(0,191,143,0.4) 60%, transparent 100%)" }}
        />
        <div
          className="absolute bottom-1/4 right-0 w-[300px] h-[300px] rounded-full opacity-20 blur-[120px] animate-pulse delay-500"
          style={{ background: "radial-gradient(circle, rgba(48,38,99,0.8) 0%, rgba(0,191,143,0.4) 60%, transparent 100%)" }}
        />
      </div>
 
      {/* Heading */}
      <motion.h2
        className="text-4xl sm:text-5xl font-bold bg-clip-text text-transparent z-10"
        style={{ backgroundImage: "linear-gradient(135deg, #3B9EFF, #1877F2, #8B5CF6)" }}
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        My Skills
      </motion.h2>
 
      {/* Subtext */}
      <motion.p
        className="mt-3 mb-10 text-base sm:text-lg z-10"
        style={{ color: "#7898C8" }}
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        Modern Applications | Modern Technologies
      </motion.p>
 
      {/* Skills Row â€” overflow-x-hidden only, py-6 gives icons room to scale */}
      <div className="relative w-full overflow-x-hidden overflow-y-visible py-6">
        <motion.div
          className="flex gap-8 text-6xl"
          ref={trackRef}
          style={{
            x,
            color: "#1877F2",
            whiteSpace: "nowrap",
            willChange: "transform",
          }}
        >
          {repeated.map((s, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-2 min-w-[120px]"
              title={s.name}
            >
              <span className="hover:scale-125 transition-transform duration-300 block">
                {s.icon}
              </span>
              <p className="text-base font-semibold" style={{ color: "#B8D4F8" }}>{s.name}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
 
export default Skills;