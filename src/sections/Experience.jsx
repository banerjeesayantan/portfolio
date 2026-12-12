import { useState, useEffect, useRef } from "react";

const Experiences = [
  {
    id: "01",
    tags: ["3D", "WEB"],
    meta: "Dec 2025–Mar 2026 · Open Source",
    title: "OPEN-CAD",
    desc: "Built a browser-based 3D rendering and geometry workflow system optimized for real-time modeling, interactive computation, and smoother in-browser design operations.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="22" height="22">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    id: "02",
    tags: ["AI", "BACKEND"],
    meta: "Jul–Oct 2024 · Independent Build",
    title: "NeuralCore API",
    desc: "Designed scalable backend infrastructure for AI-driven APIs optimized for low-latency processing and high-throughput workloads.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="22" height="22">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    id: "03",
    tags: ["AEROSPACE", "SYSTEMS"],
    meta: "Jan–Apr 2023 · Engineering Program",
    title: "GE Aerospace",
    desc: "Contributed to avionics systems and engineering workflows focused on structured evaluation, integration reliability, and system stability.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="22" height="22">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
  {
    id: "04",
    tags: ["RESEARCH", "ANALYTICAL"],
    meta: "Dec 2017–Feb 2018 · Research Assistant",
    title: "Royal Society × IISER Kolkata",
    desc: "Modeled complex chemical systems computationally.Achieved 95% consistency across theoretical benchmarks.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="22" height="22">
        <path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v11m0 0h10m-10 0a2 2 0 0 1-2-2M19 14a2 2 0 0 0 2-2V3" />
      </svg>
    ),
  },
];

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@600;700&family=Inter:wght@400;500&display=swap');

  * {
    box-sizing: border-box;
  }

  .exp-root {
    background: #060F23;
    min-height: 100vh;
    width: 100%;
    display: flex;
    justify-content: center;
    font-family: 'Inter', sans-serif;
  }

  .exp-wrap {
    width: 100%;
    max-width: 1000px;
    padding: 64px 20px;
  }

  /* Header */
  .section-label {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 12px;
  }

  .label-line {
    width: 24px;
    height: 1px;
    background: #1877F2;
  }

  .label-text {
    color: #3B9EFF;
    font-size: 10px;
    letter-spacing: .22em;
    text-transform: uppercase;
  }

  .exp-heading {
    font-family: 'Poppins', sans-serif;
    font-size: clamp(1.8rem, 5vw, 3.5rem);
    font-weight: 700;
    color: #F0F6FF;
    margin-bottom: 10px;
  }

  .exp-sub {
    color: #4A6490;
    font-size: 0.95rem;
    margin-bottom: 48px;
    line-height: 1.6;
  }

  /* Timeline */
  .timeline {
    position: relative;
  }

  .tl-line {
    position: absolute;
    left: 18px;
    top: 0;
    bottom: 18px;
    width: 1px;
    background: rgba(59,158,255,0.15);
  }

  .tl-row {
    display: flex;
    gap: 16px;
    margin-bottom: 18px;
    opacity: 0;
    transform: translateX(20px);
    transition: 0.5s ease;
  }

  .tl-row:last-child {
    margin-bottom: 0;
  }

  .tl-row.visible {
    opacity: 1;
    transform: translateX(0);
  }

  /* Dot */
  .dot-ring {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    border: 1px solid rgba(59,158,255,0.20);
    background: rgba(11,22,40,0.80);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .dot-inner {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: #1877F2;
  }

  /* Card */
  .card {
    flex: 1;
    border-radius: 16px;
    border: 1px solid rgba(59,158,255,0.08);
    background: rgba(11,22,40,0.72);
    backdrop-filter: blur(18px);
    padding: 20px;
    display: flex;
    justify-content: space-between;
    gap: 14px;
    transition: 0.25s;
    min-width: 0;
  }

  .card:hover {
    background: rgba(9,20,46,0.90);
    border-color: rgba(24,119,242,0.24);
    transform: translateY(-2px);
  }

  .card-meta {
    color: #3B9EFF;
    font-size: 10px;
    letter-spacing: .15em;
    text-transform: uppercase;
    margin-bottom: 6px;
  }

  .card-title {
    font-family: 'Poppins', sans-serif;
    font-size: 1.3rem;
    color: #F0F6FF;
    margin-bottom: 6px;
  }

  .card-id {
    color: #4A6490;
    font-size: 10px;
    margin-bottom: 10px;
  }

  .card-desc {
    color: #7898C8;
    font-size: 0.9rem;
    line-height: 1.6;
  }

  .card-icon {
    width: 42px;
    height: 42px;
    border-radius: 10px;
    background: rgba(24,119,242,0.08);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #1877F2;
    flex-shrink: 0;
  }

  /* ======================
     RESPONSIVE FIXES
  ====================== */

  /* Tablet */
  @media (max-width: 768px) {
    .exp-wrap {
      padding: 50px 16px;
    }

    .card {
      padding: 18px;
    }
  }

  /* Mobile — center the header block */
  @media (max-width: 480px) {
    .exp-header {
      text-align: center;
    }

    .section-label {
      justify-content: center;
    }

    .tl-row {
      flex-direction: column;
      align-items: flex-start;
    }

    .tl-line {
      left: 16px;
    }

    .card {
      flex-direction: column;
    }

    .card-icon {
      align-self: flex-end;
    }
  }
`;

export default function ExperienceTimeline() {
  const [visibleRows, setVisibleRows] = useState([]);
  const rowRefs = useRef([]);

  useEffect(() => {
    const observers = rowRefs.current.map((el, i) => {
      if (!el) return null;

      const obs = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          setVisibleRows((prev) => [...new Set([...prev, i])]);
          obs.disconnect();
        }
      }, { threshold: 0.15 });

      obs.observe(el);
      return obs;
    });

    return () => observers.forEach((o) => o && o.disconnect());
  }, []);

  return (
    <>
      <style>{styles}</style>

      <div id="experience" className="exp-root">
        <div className="exp-wrap">

          {/* Header — wrapped so mobile centering applies cleanly */}
          <div className="exp-header">
            <div className="section-label">
              <span className="label-line" />
              <span className="label-text">My Journey</span>
              <span className="label-line" />
            </div>

            <h2 className="exp-heading">Experience</h2>
            <p className="exp-sub">
              A timeline of my professional journey and the roles I've embraced.
            </p>
          </div>

          <div className="timeline">
            <div className="tl-line" />

            {Experiences.map((exp, i) => (
              <div
                key={exp.id}
                ref={(el) => (rowRefs.current[i] = el)}
                className={`tl-row ${visibleRows.includes(i) ? "visible" : ""}`}
              >
                <div className="dot-ring">
                  <span className="dot-inner" />
                </div>

                <div className="card">
                  <div>
                    <p className="card-meta">{exp.meta}</p>
                    <h3 className="card-title">{exp.title}</h3>
                    <p className="card-id">{exp.id} · {exp.tags.join(" · ")}</p>
                    <p className="card-desc">{exp.desc}</p>
                  </div>

                  <div className="card-icon">
                    {exp.icon}
                  </div>
                </div>
              </div>
            ))}

          </div>

        </div>
      </div>
    </>
  );
}