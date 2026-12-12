import React, { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";


const Home = () => {
  const roles = useMemo(
    () => [
      "Full Stack Engineer",
      "Backend Systems Engineer",
      "AI Applications Developer",
    ],
    [],
  );

  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[index];
    if (!current) return;

    const timeout = setTimeout(
      () => {
        if (!deleting && subIndex < current.length) {
          setSubIndex((v) => v + 1);
        } else if (!deleting && subIndex === current.length) {
          setTimeout(() => setDeleting(true), 1200);
        } else if (deleting && subIndex > 0) {
          setSubIndex((v) => v - 1);
        } else if (deleting && subIndex === 0) {
          setDeleting(false);
          setIndex((p) => (p + 1) % roles.length);
        }
      },
      deleting ? 40 : 60,
    );

    return () => clearTimeout(timeout);
  }, [subIndex, index, deleting, roles]);

  const clients = [
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80",
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    "https://images.unsplash.com/photo-1504593811423-6dd665756598?w=200&q=80",
  ];

  return (
    <section
      id="hero"
      className="min-h-screen w-full relative overflow-hidden"
      style={{ backgroundColor: "#020817" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@600;700&family=Inter:wght@400;500;600&display=swap');

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes h-pulse {
          0%, 100% { opacity: 0.7; }
          50% { opacity: 1; }
        }

        /* â”€â”€ Cursor â”€â”€ */
        .h-cursor {
          display: inline-block;
          width: 2px;
          height: 1em;
          background-color: #3B9EFF;
          border-radius: 1px;
          margin-left: 2px;
          vertical-align: middle;
          animation: blink 1s step-end infinite;
          flex-shrink: 0;
        }

        /* â”€â”€ Glow blobs â”€â”€ */
        .h-glow-tl {
          position: absolute;
          top: -80px; left: -80px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(24,119,242,0.13) 0%, rgba(24,119,242,0.03) 60%, transparent 100%);
          filter: blur(100px);
          animation: h-pulse 4s ease-in-out infinite;
          pointer-events: none;
          width: clamp(220px, 45vw, 480px);
          height: clamp(220px, 45vw, 480px);
        }
        .h-glow-br {
          position: absolute;
          bottom: -80px; right: -80px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(139,92,246,0.09) 0%, rgba(24,119,242,0.04) 60%, transparent 100%);
          filter: blur(120px);
          animation: h-pulse 4s ease-in-out infinite 0.5s;
          pointer-events: none;
          width: clamp(200px, 40vw, 480px);
          height: clamp(200px, 40vw, 480px);
        }


        /* â”€â”€ Eyebrow â”€â”€ */
        .h-eyebrow {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: clamp(8px, 2vw, 12px);
          margin-bottom: clamp(12px, 2.5vw, 20px);
          /* FIX: reserve a fixed height so the row never collapses/shifts */
          height: 28px;
          flex-wrap: nowrap;
          overflow: hidden;
        }
        .h-eyebrow-line-l {
          flex-shrink: 0;
          width: clamp(18px, 3vw, 32px);
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(59,158,255,0.65));
        }
        .h-eyebrow-line-r {
          flex-shrink: 0;
          width: clamp(18px, 3vw, 32px);
          height: 1px;
          background: linear-gradient(90deg, rgba(59,158,255,0.65), transparent);
        }

        /*
          FIX: the typewriter text container gets a fixed width equal to the
          longest role string so the side lines never jump left/right as
          characters type in or out.  We use the longest string
          "AI-Driven Application Builder" â‰ˆ 29 chars.
          clamp keeps it from overflowing on narrow screens.
        */
        .h-eyebrow-text-wrap {
          /* wide enough for the longest role at max font size (~0.8rem * 29ch â‰ˆ 348px)
             but never wider than 70vw on small screens */
          width: min(348px, 70vw);
          flex-shrink: 0;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .h-eyebrow-text {
          font-family: 'Inter', sans-serif;
          font-weight: 500;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #3B9EFF;
          display: inline-flex;
          align-items: center;
          white-space: nowrap;
          font-size: clamp(0.6rem, 1.5vw, 0.8rem);
          min-height: 1.4em;
        }

        /* â”€â”€ H1 â”€â”€ */
        .h-h1 {
          font-family: 'Poppins', sans-serif;
          font-weight: 700;
          line-height: 1.1;
          letter-spacing: -0.02em;
          color: #F0F6FF;
          margin: 0 0 clamp(12px, 3vw, 24px);
          font-size: clamp(1.75rem, 7.5vw, 4.5rem);
        }
        .h-name {
          display: inline-block;
          background: linear-gradient(135deg, #F0F6FF 0%, #A8C4F0 45%, #8B5CF6 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-family: 'Poppins', sans-serif;
          font-weight: 700;
        }

        /* â”€â”€ Para â”€â”€ */
        .h-para {
          font-family: 'Inter', sans-serif;
          font-weight: 400;
          line-height: 1.75;
          color: #7898C8;
          max-width: min(460px, 90vw);
          margin: 0 auto;
          font-size: clamp(0.82rem, 2.2vw, 1rem);
        }

        /* â”€â”€ Buttons â”€â”€ */
        .h-btn-row {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-top: clamp(24px, 5vw, 44px);
          width: 100%;
        }
        .h-btn-primary,
        .h-btn-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 6px;
          font-family: 'Inter', sans-serif;
          letter-spacing: 0.04em;
          text-decoration: none;
          white-space: nowrap;
          cursor: pointer;
          transition: all 0.25s ease;
          font-size: 0.9rem;
          padding: 13px 36px;
          min-height: 48px;
          /* Full width on mobile, capped so they don't stretch absurdly */
          width: 100%;
          max-width: 320px;
        }
        .h-btn-primary {
          background: #1877F2;
          color: #F0F6FF;
          font-weight: 600;
          border: none;
          box-shadow: 0 0 0 0 rgba(59,158,255,0);
        }
        .h-btn-primary:hover {
          background: #0D5BD1;
          color: #ffffff;
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(24,119,242,0.35);
        }
        .h-btn-primary:active {
          transform: translateY(1px) scale(0.985);
        }
        .h-btn-secondary {
          background: transparent;
          color: #A8C4F0;
          font-weight: 500;
          border: 1px solid rgba(59,158,255,0.22);
        }
        .h-btn-secondary:hover {
          border-color: rgba(59,158,255,0.50);
          background: rgba(24,119,242,0.07);
          color: #F0F6FF;
          transform: translateY(-2px);
        }
        .h-btn-secondary:active {
          transform: translateY(1px) scale(0.985);
        }

        /* â”€â”€ Laptop and above: side-by-side, auto width â”€â”€ */
        @media (min-width: 1024px) {
          .h-btn-row {
            flex-direction: row;
            width: auto;
            gap: 18px;
          }
          .h-btn-primary,
          .h-btn-secondary {
            width: auto;
            max-width: none;
            min-width: 160px;
            font-size: clamp(0.78rem, 1.8vw, 0.9rem);
            padding: clamp(9px, 2vw, 13px) clamp(20px, 4vw, 36px);
          }
        }

        /* â”€â”€ Rating â”€â”€ */
        .h-rating-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          margin-top: clamp(24px, 5vw, 44px);
        }
        .h-avatars {
          display: flex;
          align-items: center;
        }
        .h-avatar {
          width: clamp(26px, 4vw, 34px);
          height: clamp(26px, 4vw, 34px);
          border-radius: 50%;
          border: 2px solid #020817;
          object-fit: cover;
          box-shadow: 0 0 0 1px rgba(59,158,255,0.20);
        }
        .h-avatar + .h-avatar { margin-left: -8px; }

        .h-stars-row {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .h-stars {
          display: flex;
          align-items: center;
          gap: 2px;
          font-size: clamp(11px, 2vw, 14px);
          color: #f59e0b;
        }
        .h-star-half {
          position: relative;
          display: inline-block;
        }
        .h-star-half .h-star-bg { color: rgba(24,119,242,0.18); }
        .h-star-half .h-star-fg {
          position: absolute;
          left: 0; top: 0;
          width: 50%;
          overflow: hidden;
          color: #f59e0b;
        }
        .h-rating-label {
          font-family: 'Inter', sans-serif;
          font-size: clamp(0.7rem, 1.6vw, 0.8rem);
          color: #4A6490;
          letter-spacing: 0.04em;
        }

        /* â”€â”€ Ultra-wide cap â”€â”€ */
        @media (min-width: 1920px) {
          .h-inner { max-width: 800px !important; }
        }

        /* â”€â”€ Laptop only: nudge content down to clear navbar gap â”€â”€ */
        @media (min-width: 1024px) {
          .h-inner {
            margin-top: 60px;
          }
        }
      `}</style>

      {/* Background glows + midline */}
      <div className="absolute inset-0 pointer-events-none">
        <div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse at 20% 20%,rgba(24,119,242,0.07) 0%,transparent 60%)'}}/>
        <div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse at 80% 80%,rgba(139,92,246,0.05) 0%,transparent 60%)'}}/>
        <div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse at 50% 50%,rgba(14,165,233,0.04) 0%,transparent 70%)'}}/>
        <div className="h-glow-tl" />
        <div className="h-glow-br" />
      </div>

      {/* â”€â”€ Main content â”€â”€ */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-8 lg:px-16">
        <div
          className="h-inner text-center w-full"
          style={{ maxWidth: "700px", margin: "0 auto", padding: "clamp(48px, 10vh, 96px) 0" }}
        >
          {/* Typewriter eyebrow */}
          <motion.div
            className="h-eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="h-eyebrow-line-l" />
            {/* FIX: fixed-width wrapper prevents left/right shift as text types */}
            <span className="h-eyebrow-text-wrap">
              <span className="h-eyebrow-text">
                {roles[index]?.substring(0, subIndex)}
                <span className="h-cursor" />
              </span>
            </span>
            <span className="h-eyebrow-line-r" />
          </motion.div>

          {/* H1 */}
          <motion.h1
            className="h-h1"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            Hi, I&apos;m
            <br />
            <span className="h-name">Sayantan Banerjee</span>
          </motion.h1>

          {/* Para */}
          <motion.p
            className="h-para"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            I build scalable systems, backend services, and fast web applications that deliver performance and real business outcomes. 

          </motion.p>

          {/* Buttons */}
          <motion.div
            className="h-btn-row"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="h-btn-primary"
            >
              Download Resume
            </a>
            <a href="#projects" className="h-btn-secondary">
              View My Work
            </a>
          </motion.div>

          {/* Rating */}
          <motion.div
            className="h-rating-wrap"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.7 }}
          >
            {/* Avatars */}
            <div className="h-avatars">
              {clients.map((img, i) => (
                <img key={i} src={img} alt="client" className="h-avatar" />
              ))}
            </div>

            {/* Stars + label */}
            <div className="h-stars-row">
              <div className="h-stars">
                {[1, 2, 3, 4].map((s) => (
                  <span key={s}>â˜…</span>
                ))}
                <span className="h-star-half">
                  <span className="h-star-bg">â˜…</span>
                  <span className="h-star-fg">â˜…</span>
                </span>
              </div>
              <span className="h-rating-label">4.5 Client Rating</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Home;