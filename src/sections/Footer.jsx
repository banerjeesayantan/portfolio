import { useEffect, useRef } from "react";
import Logo from "../assets/Logo.png";

const Footer = () => {
  const ctaRef = useRef(null);

  useEffect(() => {
    const el = ctaRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.classList.add("cta-visible");
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@600;700&family=Inter:wght@400;500&display=swap');

        .footer-root {
          width: 100%;
          margin-top: 0;
          font-family: 'Inter', sans-serif;
          background: #020817;
        }

        /* ── CTA BOX ── */
        .cta-wrapper {
          max-width: 960px;
          margin: 0 auto;
          padding: 4rem 1.25rem 0;
        }

        .cta-box {
          position: relative;
          border-radius: 1.25rem;
          border: 1px solid rgba(24,119,242,0.16);
          background: rgba(11,22,40,0.72);
          backdrop-filter: blur(18px);
          overflow: hidden;
          padding: 3.5rem 2rem;
          text-align: center;
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }

        .cta-visible .cta-box {
          opacity: 1;
          transform: translateY(0);
        }

        /* subtle blue corner glow */
        .cta-box::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse 65% 55% at 50% 110%, rgba(24,119,242,0.08) 0%, transparent 70%);
          pointer-events: none;
        }

        /* top-center accent line */
        .cta-box::after {
          content: '';
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 45%;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(24,119,242,0.45) 50%, transparent);
        }

        .cta-eyebrow {
          font-family: 'Inter', sans-serif;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.14em;
          color: #7898C8;
          margin: 0 auto 0.85rem;
        }

        .cta-heading {
          font-family: 'Poppins', sans-serif;
          font-weight: 700;
          font-size: clamp(1.6rem, 4vw, 2.6rem);
          color: #F0F6FF;
          line-height: 1.25;
          margin: 0 auto 0.9rem;
          max-width: 100%;
        }

        .cta-heading span {
          background: linear-gradient(135deg, #1877F2, #3B9EFF);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .cta-sub {
          font-family: 'Inter', sans-serif;
          font-size: clamp(0.875rem, 1.5vw, 0.975rem);
          color: #7898C8;
          max-width: 440px;
          margin: 0 auto 2rem;
          line-height: 1.6;
        }

        /* Primary CTA Button */
        .cta-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.75rem 1.75rem;
          min-height: 44px;
          background: #1877F2;
          color: #F0F6FF;
          font-family: 'Inter', sans-serif;
          font-weight: 500;
          font-size: 0.925rem;
          border-radius: 0.5rem;
          border: none;
          cursor: pointer;
          text-decoration: none;
          transition: background 0.25s ease, transform 0.22s ease, box-shadow 0.25s ease;
          box-shadow: 0 0 0 rgba(24,119,242,0);
        }

        .cta-btn-primary:hover {
          background: #0D5BD1;
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(24,119,242,0.30);
        }

        .cta-btn-primary:active {
          transform: translateY(0);
        }

        .btn-arrow {
          transition: transform 0.2s ease;
        }
        .cta-btn-primary:hover .btn-arrow {
          transform: translateX(3px);
        }

        /* ── FOOTER NAV ── */
        .footer-nav-section {
          margin-top: 5rem;
          border-top: 1px solid rgba(24,119,242,0.07);
          background: rgba(6,15,35,0.60);
        }

        .footer-nav-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 3rem 1.25rem 2.5rem;
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
        }

        @media (min-width: 768px) {
          .footer-nav-inner {
            grid-template-columns: 1.4fr 1fr 1fr;
            gap: 2rem;
          }
        }

        /* Logo + brand block */
        .footer-brand {}

        .footer-logo-wrap {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          margin-bottom: 0.85rem;
        }

        .footer-logo-mark {
          width: 36px;
          height: 36px;
          background: #1877F2;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Poppins', sans-serif;
          font-weight: 700;
          font-size: 1rem;
          color: #fff;
          flex-shrink: 0;
        }

        .footer-logo-name {
          font-family: 'Poppins', sans-serif;
          font-weight: 600;
          font-size: 1.05rem;
          color: #F0F6FF;
          letter-spacing: 0.02em;
        }

        .footer-brand-desc {
          font-size: 0.85rem;
          color: #7898C8;
          line-height: 1.65;
          max-width: 260px;
        }

        /* Nav columns */
        .footer-col-title {
          font-family: 'Poppins', sans-serif;
          font-weight: 600;
          font-size: 0.90rem;
          letter-spacing: 0.10em;
          text-transform: uppercase;
          color: #A8C4F0;
          margin-bottom: 1rem;
        }

        .footer-nav-links {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .footer-nav-links a {
          font-size: 0.875rem;
          color: #7898C8;
          text-decoration: none;
          transition: color 0.2s ease, padding-left 0.18s ease;
        }

        .footer-nav-links a:hover {
          color: #F0F6FF;
          padding-left: 4px;
        }

        /* ── FOOTER BOTTOM BAR ── */
        .footer-bottom {
          border-top: 1px solid rgba(24,119,242,0.05);
          background: #020817;
        }

        .footer-bottom-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 1.35rem 1.25rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          text-align: center;
        }

        @media (min-width: 640px) {
          .footer-bottom-inner {
            flex-direction: row;
            justify-content: space-between;
            text-align: left;
          }
        }

        .footer-copyright {
          font-size: 0.78rem;
          color: #7898C8;
          font-family: 'Inter', sans-serif;
        }

        .footer-copyright span {
          color: #7898C8;
        }

        .footer-status {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          font-size: 0.75rem;
          color: #7898C8;
          font-family: 'Inter', sans-serif;
        }

        .status-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #1877F2;
          flex-shrink: 0;
          box-shadow: 0 0 6px rgba(24,119,242,0.60);
          animation: pulse-dot 2.2s ease-in-out infinite;
        }

        @keyframes pulse-dot {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }

        /* ── Responsive tweaks ── */
        @media (max-width: 479px) {
          .cta-box {
            padding: 2.25rem 1.25rem;
          }
          .cta-btn-primary {
            width: 100%;
            justify-content: center;
          }
        }

        @media (min-width: 480px) and (max-width: 767px) {
          .cta-box {
            padding: 2.75rem 1.75rem;
          }
        }

        @media (min-width: 1280px) {
          .cta-wrapper {
            max-width: 1040px;
          }
        }
      `}</style>

      <footer className="footer-root">
        {/* ── CTA BOX ── */}
        <div className="cta-wrapper" ref={ctaRef}>
          <div className="cta-box">
            <p className="cta-eyebrow">HAVE A PROJECT IN MIND?</p>
            <h2 className="cta-heading">
              Let's build something <span>meaningful.</span>
            </h2>
            <a href="#contact" className="cta-btn-primary">
              Let's Connect
              <svg
                className="btn-arrow"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>

        {/* ── FOOTER NAV ── */}
        <div className="footer-nav-section">
          <div className="footer-nav-inner">
            {/* Brand */}
            <div className="footer-brand">
              <div className="footer-logo-wrap">
                <img
                  src={Logo}
                  alt="Sayantan Banerjee logo"
                  className="h-16 w-auto max-w-[220px] object-contain"
                />
              </div>
              <p className="footer-brand-desc">
                Backend engineer & AI systems architect building scalable,
                high-performance products.
              </p>
            </div>

            {/* Navigate */}
            <div>
              <p className="footer-col-title">Navigate</p>
              <ul className="footer-nav-links">
                {[
                  "Hero",
                  "About",
                  "Skills",
                  "Projects",
                  "Services",
                  "Experience",
                  "Testimonials",
                  "Contact",
                ].map((item) => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase()}`}>{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect */}
            <div>
              <p className="footer-col-title">Connect</p>
              <ul className="footer-nav-links">
                <li>
                  <a href="https://github.com/banerjeesayantan/" target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/sayantan-banerjee-7748ab356/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="mailto:a.francisco.2027@gmail.com">Email Me</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* ── BOTTOM BAR ── */}
        <div className="footer-bottom">
          <div className="footer-bottom-inner">
            <p className="footer-copyright">
              © {new Date().getFullYear()} <span>Sayantan</span>. All rights
              reserved.
            </p>

            {/* Status */}
            <div className="footer-status">
              <span className="status-dot" />
              Available for new projects
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
