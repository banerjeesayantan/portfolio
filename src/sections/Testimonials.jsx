import React from "react";
import { motion } from "framer-motion";

import m1 from "../assets/m1.PNG";
import m2 from "../assets/m2.PNG";
import w1 from "../assets/w1.PNG";
import w2 from "../assets/w2.PNG";

/* â”€â”€â”€ Inline keyframes injected once â”€â”€â”€ */
const STYLE = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');

  @keyframes drift {
    0%   { transform: translate(0px, 0px) scale(1); }
    33%  { transform: translate(18px, -22px) scale(1.04); }
    66%  { transform: translate(-12px, 14px) scale(0.97); }
    100% { transform: translate(8px, -8px) scale(1.02); }
  }

  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position: 200% center; }
  }

  .card-glass {
    background: rgba(11,22,40,0.72);
    backdrop-filter: blur(24px) saturate(180%);
    -webkit-backdrop-filter: blur(24px) saturate(180%);
    border: 1px solid rgba(59,158,255,0.09);
    transition: background 0.35s ease, border-color 0.35s ease, transform 0.35s ease, box-shadow 0.35s ease;
  }
  .card-glass:hover {
    background: rgba(9,20,46,0.88);
    border-color: rgba(24,119,242,0.22);
    transform: translateY(-3px) scale(1.012);
    box-shadow: 0 24px 60px rgba(0,0,0,0.45), 0 0 0 1px rgba(24,119,242,0.07) inset;
  }

  .shimmer-badge {
    background: linear-gradient(90deg,
      rgba(59,158,255,0.05) 0%,
      rgba(59,158,255,0.12) 40%,
      rgba(59,158,255,0.05) 80%
    );
    background-size: 200% auto;
    animation: shimmer 4s linear infinite;
  }
`;

/* â”€â”€â”€ Star Rating â”€â”€â”€ */
const StarRating = () => (
  <div className="flex gap-[3px] mb-5">
    {[...Array(5)].map((_, i) => (
      <svg
        key={i}
        viewBox="0 0 20 20"
        style={{ width: 12, height: 12, fill: "#f59e0b", filter: "drop-shadow(0 0 4px rgba(251,191,36,0.55))" }}
      >
        <path d="M10 1l2.39 4.84 5.34.78-3.87 3.77.91 5.32L10 13.27 5.23 15.71l.91-5.32L2.27 6.62l5.34-.78z" />
      </svg>
    ))}
  </div>
);

/* â”€â”€â”€ Ambient orb â”€â”€â”€ */
const Orb = ({ style }) => (
  <div
    className="absolute rounded-full pointer-events-none"
    style={{ filter: "blur(90px)", animation: "drift 18s ease-in-out infinite alternate", ...style }}
  />
);

/* â”€â”€â”€ Data â”€â”€â”€ */
const testimonials = [
  {
    name: "Yash Sahu",
    role: "Software Engineer",
    company: "HCL Technologies",
    review:
      "Sayantan built a scalable backend with clean APIs and structured pipelines. Strong focus on data flow, performance, and reliability under load.",
    image: m1,
    initials: "YS",
    accent: "rgba(24,119,242,0.50)",
  },
  {
    name: "Heather Forster",
    role: "Product Designer",
    company: "PixelWorks",
    review:
      "Sayan connects the frontend and backend seamlessly. The experience felt smooth and fast, not just a demo, but something real users can rely on.",
    image: w1,
    initials: "HF",
    accent: "rgba(14,165,233,0.45)",
  },
  {
    name: "Amy Jacobson",
    role: "Tech Manager",
    company: "CodeEmpire",
    review:
      "Sayantan handled everything end-to-end from architecture to deployment. We didn't have to micromanage him. He just delivered, consistently and on time.",
    image: m2,
    initials: "AJ",
    accent: "rgba(139,92,246,0.45)",
  },
  {
    name: "Carry Smith",
    role: "Chief Technology Officer",
    company: "Innovate Labs",
    review:
      "Sayantan Banerjee approaches problems with a performance-first mindset. No shortcuts, everything was structured for scale from day one. Systems were built to handle load, not just pass tests.",
    image: w2,
    initials: "CS",
    accent: "rgba(59,158,255,0.40)",
  },
];

const cornerRadius = [
  "rounded-tl-3xl rounded-tr-lg rounded-bl-lg",
  "rounded-tr-3xl rounded-tl-lg rounded-br-lg",
  "rounded-bl-3xl rounded-tl-lg rounded-br-lg",
  "rounded-br-3xl rounded-tr-lg rounded-bl-lg",
];

/* â”€â”€â”€ Card â”€â”€â”€ */
const TestimonialCard = ({ t, i }) => (
  <motion.div
    key={t.name}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
    viewport={{ once: true }}
    className={`card-glass relative flex flex-col p-8 ${cornerRadius[i]} overflow-hidden`}
  >
    {/* Per-card accent glow */}
    <div
      className="absolute -bottom-10 -right-10 w-48 h-48 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      style={{
        background: `radial-gradient(circle, ${t.accent} 0%, transparent 70%)`,
        filter: "blur(40px)",
      }}
    />

    {/* Top: accent line */}
    <div
      className="absolute top-0 left-8 right-8 h-px"
      style={{
        background: `linear-gradient(90deg, transparent, ${t.accent}, transparent)`,
      }}
    />

    {/* Decorative quote mark */}
    <span
      className="absolute top-3 right-5 text-[80px] font-bold leading-none select-none pointer-events-none"
      style={{
        fontFamily: "DM Serif Display, Georgia, serif",
        color: "rgba(24,119,242,0.05)",
      }}
    >
      "
    </span>

    <StarRating />

    {/* Review */}
    <p
      className="text-[15px] leading-[1.75] flex-1 mb-6"
      style={{
        fontFamily: "DM Sans, sans-serif",
        color: "rgba(168,196,240,0.75)",
        letterSpacing: "-0.01em",
        fontWeight: 300,
      }}
    >
      {t.review}
    </p>

    {/* Divider */}
    <div
      className="mb-5 h-px w-10"
      style={{ background: "rgba(59,158,255,0.14)" }}
    />

    {/* Author */}
    <div className="flex items-center gap-3.5">
      <div
        className="w-11 h-11 rounded-full flex-shrink-0 p-[1.5px]"
        style={{
          background: `linear-gradient(135deg, ${t.accent}, rgba(255,255,255,0.05))`,
        }}
      >
        <div className="w-full h-full rounded-full overflow-hidden" style={{ background: "#0B1628" }}>
          <img
            src={t.image}
            alt={t.name}
            className="w-full h-full object-cover"
            loading="lazy"
            onError={(e) => {
              e.target.style.display = "none";
              const fb = e.target.nextElementSibling;
              if (fb) fb.style.display = "flex";
            }}
          />
          <div
            className="w-full h-full items-center justify-center text-sm font-medium hidden"
            style={{ color: "#F0F6FF", fontFamily: "DM Sans, sans-serif" }}
          >
            {t.initials}
          </div>
        </div>
      </div>

      <div>
        <p
          className="text-sm font-semibold"
          style={{ color: "#F0F6FF", fontFamily: "DM Sans, sans-serif", letterSpacing: "-0.01em" }}
        >
          {t.name}
        </p>
        <p
          className="text-xs mt-0.5"
          style={{ color: "#4A6490", fontFamily: "DM Sans, sans-serif", letterSpacing: "0.01em" }}
        >
          {t.role} Â· <span style={{ color: "rgba(74,100,144,0.65)" }}>{t.company}</span>
        </p>
      </div>
    </div>
  </motion.div>
);

/* â”€â”€â”€ Main Component â”€â”€â”€ */
const Testimonials = () => {
  return (
    <>
      <style>{STYLE}</style>

      <section
        id="testimonials"
        className="relative min-h-screen text-white flex flex-col items-center px-6 py-24 overflow-hidden"
        style={{ backgroundColor: "#020817" }}
      >
        {/* â”€â”€ Background atmosphere â”€â”€ */}

        {/* Noise texture overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.018]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            backgroundSize: "128px",
          }}
        />

        {/* Ambient orbs */}
        <Orb style={{
          top: "-8rem", left: "-8rem", width: 520, height: 520,
          background: "radial-gradient(circle, rgba(24,119,242,0.11) 0%, transparent 70%)",
          animationDelay: "0s",
        }} />
        <Orb style={{
          top: "6rem", right: "-5rem", width: 420, height: 420,
          background: "radial-gradient(circle, rgba(14,165,233,0.08) 0%, transparent 70%)",
          animationDelay: "-5s", animationDuration: "22s",
        }} />
        <Orb style={{
          bottom: "4rem", left: "50%", transform: "translateX(-50%)", width: 360, height: 360,
          background: "radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)",
          animationDelay: "-9s", animationDuration: "20s",
        }} />

        {/* Subtle grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(24,119,242,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(24,119,242,0.035) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)",
          }}
        />

        {/* â”€â”€ Header â€” FIXED: plain large serif H2, clean subtitle, no badge box â”€â”€ */}
        <motion.div
          className="relative z-10 text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2
            className="mb-3"
            style={{
              fontFamily: "Poppins, sans-serif",
              fontSize: "clamp(1.8rem, 5vw, 3.5rem)",
              fontWeight: 700,
              color: "#F0F6FF",
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            Testimonials
          </h2>

          <p
            style={{
              fontFamily: "DM Sans, sans-serif",
              fontSize: "clamp(0.9rem, 2vw, 1.0625rem)",
              fontWeight: 300,
              color: "#4A6490",
              letterSpacing: "-0.01em",
              margin: 0,
            }}
          >
            Loved by those who matter.
          </p>
        </motion.div>

        {/* â”€â”€ Grid â”€â”€ */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-4xl w-full">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} t={t} i={i} />
          ))}
        </div>

        {/* â”€â”€ Bottom CTA nudge â”€â”€ */}
        <motion.p
          className="relative z-10 mt-14 text-xs tracking-widest uppercase"
          style={{ color: "rgba(74,100,144,0.40)", fontFamily: "DM Sans, sans-serif" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          viewport={{ once: true }}
        >
          â€” Join 200+ satisfied collaborators â€”
        </motion.p>
      </section>
    </>
  );
};

export default Testimonials;
