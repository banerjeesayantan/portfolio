import React from "react";
import { motion } from "framer-motion";

import boy from "../assets/sayantan-banerjee-software-engineer-ai-backend-developer-headshot.webp";

const About = () => {
  const stats = [
    { label: "Experience", value: "5+ Years" },
    { label: "Projects", value: "50+" },
    { label: "Specialization", value: "Backend Systems · AI Automation · Architecture" },
  ];

  return (
    <section
      id="about"
      className="relative min-h-screen text-white flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#060F23" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@600;700;800&family=Inter:wght@400;500;600&display=swap');

        /* stat cards â€” rigid, no hover */
        .about-stat {
          padding: 14px 10px;
          border-radius: 10px;
          background: rgba(11,22,40,0.80);
          border: 1px solid rgba(59,158,255,0.12);
          backdrop-filter: blur(18px);
          overflow: hidden;
          box-sizing: border-box;
          min-width: 0;
          cursor: default;
          user-select: none;
        }

        .about-stat .stat-label {
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          font-size: 0.65rem;
          letter-spacing: 0.06em;
          color: #3B9EFF;
          margin-bottom: 5px;
          text-transform: uppercase;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .about-stat .stat-value {
          font-family: 'Inter', sans-serif;
          font-weight: 500;
          font-size: clamp(0.72rem, 1.8vw, 0.88rem);
          color: #F0F6FF;
          line-height: 1.35;
          word-break: break-word;
          overflow-wrap: break-word;
          hyphens: auto;
        }

        /* primary btn */
        .abt-btn-p {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 46px;
          width: 100%;
          padding: 0 20px;
          background: #1877F2;
          color: #F0F6FF;
          border: 1.5px solid transparent;
          border-radius: 6px;
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          font-size: 0.9rem;
          letter-spacing: 0.03em;
          text-decoration: none;
          white-space: nowrap;
          box-sizing: border-box;
          transition: background 0.22s, transform 0.2s, box-shadow 0.22s;
          -webkit-tap-highlight-color: transparent;
        }
        .abt-btn-p:hover {
          background: #0D5BD1;
          color: #fff;
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(24,119,242,0.32);
        }
        .abt-btn-p:active {
          transform: translateY(1px) scale(0.985);
        }

        /* secondary btn */
        .abt-btn-s {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 46px;
          width: 100%;
          padding: 0 20px;
          background: transparent;
          color: #A8C4F0;
          border: 1.5px solid rgba(59,158,255,0.22);
          border-radius: 6px;
          font-family: 'Inter', sans-serif;
          font-weight: 500;
          font-size: 0.9rem;
          letter-spacing: 0.03em;
          text-decoration: none;
          white-space: nowrap;
          box-sizing: border-box;
          transition: border-color 0.22s, color 0.22s, background 0.22s, transform 0.2s;
          -webkit-tap-highlight-color: transparent;
        }
        .abt-btn-s:hover {
          border-color: rgba(59,158,255,0.52);
          color: #F0F6FF;
          background: rgba(24,119,242,0.07);
          transform: translateY(-2px);
        }
        .abt-btn-s:active {
          transform: translateY(1px) scale(0.985);
        }

        /* profile image ring */
        .profile-ring {
          position: absolute;
          inset: -14px;
          border-radius: 50%;
          border: 2px solid rgba(24,119,242,0.30);
          pointer-events: none;
        }
        .profile-ring-outer {
          position: absolute;
          inset: -26px;
          border-radius: 50%;
          border: 1px solid rgba(24,119,242,0.10);
          pointer-events: none;
        }

        /* button grid: 1-col full-width on mobile, flex row on md+ */
        .btn-grid {
          display: flex;
          flex-direction: column;
          gap: 12px;
          width: 100%;
        }
        @media (min-width: 768px) {
          .btn-grid {
            flex-direction: row;
            flex-wrap: wrap;
            gap: 16px;
            width: auto;
          }
          .abt-btn-p,
          .abt-btn-s {
            width: auto;
            padding: 0 28px;
          }
          .about-stat .stat-label {
            font-size: 0.72rem;
          }
          .about-stat {
            padding: 18px 14px;
          }
        }
      `}</style>

      {/* subtle bg glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "10%", right: "5%",
          width: "clamp(160px, 28vw, 380px)",
          height: "clamp(160px, 28vw, 380px)",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(24,119,242,0.09) 0%, transparent 70%)",
          filter: "blur(70px)",
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: "10%", left: "5%",
          width: "clamp(120px, 20vw, 280px)",
          height: "clamp(120px, 20vw, 280px)",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      {/* â”€â”€ MAIN GRID â”€â”€ */}
      <div
        className="max-w-6xl w-full mx-auto grid md:grid-cols-2 gap-12 lg:gap-20 items-center"
        style={{ padding: "clamp(80px,10vw,120px) clamp(20px,5vw,48px)" }}
      >

        {/* â•â• LEFT â€” TEXT â•â• */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center md:items-start text-center md:text-left"
        >
          {/* BIG heading â€” centered on mobile, left on md+ */}
          <h2
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2.4rem, 6vw, 4rem)",
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: "#F0F6FF",
              marginBottom: "clamp(14px, 2.5vw, 22px)",
              width: "100%",
            }}
          >
            About Me
          </h2>

          {/* paragraph */}
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: "clamp(0.875rem, 1.5vw, 1rem)",
              lineHeight: 1.75,
              color: "#7898C8",
              maxWidth: "480px",
              marginBottom: "clamp(24px, 4vw, 36px)",
            }}
          >
            I'm Sayantan, a backend-focused developer solving real performance,
            scalability, and reliability problems. I build systems and APIs that
            handle load, reduce latency, and stay stable under pressure using
            Node.js, Java, Python, C++, and AI where it adds real value.
          </p>

          {/* STATS â€” 3 rigid cards, no hover */}
          <div
            className="grid grid-cols-3 w-full"
            style={{
              gap: "8px",
              marginBottom: "clamp(24px, 4vw, 36px)",
            }}
          >
            {stats.map((item, i) => (
              <div key={i} className="about-stat">
                <p className="stat-label">{item.label}</p>
                <p className="stat-value">{item.value}</p>
              </div>
            ))}
          </div>

          {/* BUTTONS */}
          <div className="btn-grid">
            <a href="#projects" className="abt-btn-p">
              View My Work
            </a>
            <a href="#contact" className="abt-btn-s">
              Hire Me ↗
            </a>
          </div>
        </motion.div>

        {/* â•â• RIGHT â€” IMAGE â•â• */}
        <motion.div
          className="flex flex-col items-center md:items-center justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div
            className="relative"
            style={{
              width: "clamp(240px, 34vw, 340px)",
              height: "clamp(240px, 34vw, 340px)",
            }}
          >
            {/* outer blue glow */}
            <div
              className="absolute -inset-4 rounded-full blur-2xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(24,119,242,0.18) 0%, transparent 70%)",
              }}
            />

            {/* corner accents */}
            <div
              className="absolute -top-3 -left-3 w-5 h-5"
              style={{
                borderTop: "2px solid rgba(59,158,255,0.55)",
                borderLeft: "2px solid rgba(59,158,255,0.55)",
                borderRadius: "2px 0 0 0",
              }}
            />
            <div
              className="absolute -top-3 -right-3 w-5 h-5"
              style={{
                borderTop: "2px solid rgba(59,158,255,0.55)",
                borderRight: "2px solid rgba(59,158,255,0.55)",
                borderRadius: "0 2px 0 0",
              }}
            />
            <div
              className="absolute -bottom-3 -left-3 w-5 h-5"
              style={{
                borderBottom: "2px solid rgba(59,158,255,0.55)",
                borderLeft: "2px solid rgba(59,158,255,0.55)",
                borderRadius: "0 0 0 2px",
              }}
            />
            <div
              className="absolute -bottom-3 -right-3 w-5 h-5"
              style={{
                borderBottom: "2px solid rgba(59,158,255,0.55)",
                borderRight: "2px solid rgba(59,158,255,0.55)",
                borderRadius: "0 0 2px 0",
              }}
            />

            {/* photo */}
            <img
              src={boy}
              alt="profile"
              className="w-full h-full object-cover rounded-full"
              style={{
                position: "relative",
                zIndex: 1,
                objectPosition: "center 5%",
                display: "block",
              }}
            />

            {/* vignette overlay â€” radial dark fade from edges like reference */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, transparent 45%, rgba(6,15,35,0.55) 72%, rgba(6,15,35,0.92) 100%)",
                zIndex: 2,
              }}
            />

            {/* subtle blue rim at edge */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                boxShadow: "inset 0 0 0 1.5px rgba(24,119,242,0.18)",
                zIndex: 3,
                borderRadius: "50%",
              }}
            />
          </div>

          {/* name tag below image */}
          <div className="mt-10 text-center">
            <p
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 700,
                fontSize: "1.2rem",
                color: "#F0F6FF",
                letterSpacing: "0.02em",
              }}
            >
              Sayantan Banerjee
            </p>
            <div
              style={{
                marginTop: "6px",
                height: "1px",
                width: "100%",
                background:
                  "linear-gradient(90deg, transparent, rgba(24,119,242,0.55), transparent)",
              }}
            />
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.8rem",
                color: "#4A6490",
                marginTop: "6px",
                letterSpacing: "0.08em",
              }}
            >
              AI Architect &nbsp;·&nbsp; Forward Deployed Engineer
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;