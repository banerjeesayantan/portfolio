import { useState, useEffect, useRef } from "react";

const projects = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80",
    title: "DeltaFlow — AI Workflow Automation",
    description:
      "A visual workflow automation platform for connecting triggers, AI models, APIs, and team notifications. Build workflows on a canvas, run them in the background, and inspect execution history.",
    live: "https://deltaflow-git-main-banerjeesayantans-projects.vercel.app",
    github: "https://github.com/banerjeesayantan/deltaflow",
    stack: ["Next.js", "React", "TypeScript", "React Flow", "PostgreSQL", "Prisma", "Inngest"],
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&q=80",
    title: "AgentBridge AI — Customer Support Platform",
    description:
      "A multi-tenant AI customer-support platform with an embeddable chat widget, knowledge-grounded RAG answers, human escalation, voice support, and organization-level billing and controls.",
    live: "https://agentbridge-ai-git-main-banerjeesayantans-projects.vercel.app",
    github: "https://github.com/banerjeesayantan/agentbridge-ai",
    stack: ["Next.js", "React", "TypeScript", "Convex", "Clerk", "RAG", "Vapi"],
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1614854262318-831574f15f1f?w=800&q=80",
    title: "SpaceSystem — 3D Solar Explorer",
    description:
      "An immersive 3D simulation of the solar system using Three.js. Explore planets with real astronomical data, orbital mechanics, and cinematic camera controls.",
    live: "https://example.com",
    github: "https://github.com",
    stack: ["Three.js", "TypeScript", "GLSL", "Vite", "WebGL"],
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&q=80",
    title: "Yoom — Video Conferencing",
    description:
      "A full-featured video conferencing platform with real-time collaboration tools. Seamlessly connect with colleagues through HD video, chat, and screen sharing.",
    live: "https://example.com",
    github: "https://github.com",
    stack: ["Next.js", "Stream", "Clerk", "TypeScript", "Tailwind"],
  },
];

// Devicon CDN icon map — icon only, no text labels
const DEVICONS = {
  "React":        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "React Native": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "Tailwind":     "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg",
  "Vite":         "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg",
  "TypeScript":   "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  "Redux":        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg",
  "Node.js":      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  "MongoDB":      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  "Three.js":     "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/threejs/threejs-original.svg",
  "Next.js":      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  "Vercel":       "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
  "Framer":       "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
  "GLSL":         "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opengl/opengl-original.svg",
  "WebGL":        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opengl/opengl-original.svg",
  "Stream":       "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  "Clerk":        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
};

const GitHubIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

const ExternalIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

// Fallback initials badge when icon fails to load
function StackChip({ tech, index, total, cardHovered }) {
  const [imgError, setImgError] = useState(false);
  const iconSrc = DEVICONS[tech];

  return (
    <div
      title={tech}
      style={{
        width: "38px",
        height: "38px",
        borderRadius: "999px",
        background: cardHovered ? "rgba(9,20,46,0.90)" : "rgba(11,22,40,0.72)",
        border: `1.5px solid ${cardHovered ? "rgba(24,119,242,0.28)" : "rgba(59,158,255,0.12)"}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        marginLeft: index === 0 ? "0" : "-10px",
        zIndex: total - index,
        position: "relative",
        boxShadow: cardHovered
          ? "0 4px 16px rgba(24,119,242,0.10)"
          : "0 2px 8px rgba(0,0,0,0.3)",
        transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
        overflow: "hidden",
      }}
    >
      {iconSrc && !imgError ? (
        <img
          src={iconSrc}
          alt={tech}
          onError={() => setImgError(true)}
          style={{
            width: "20px",
            height: "20px",
            objectFit: "contain",
            filter: cardHovered
              ? "brightness(1) grayscale(0)"
              : "brightness(0.8) grayscale(0.15)",
            transition: "filter 0.3s ease",
          }}
        />
      ) : (
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "9px",
            fontWeight: "600",
            color: "#7898C8",
            letterSpacing: "0.02em",
          }}
        >
          {tech.slice(0, 2).toUpperCase()}
        </span>
      )}
    </div>
  );
}

function ProjectCard({ project, index, visible }) {
  const [btnLiveHovered, setBtnLiveHovered] = useState(false);
  const [btnGithubHovered, setBtnGithubHovered] = useState(false);
  // Track hover only from card body, NOT from button events
  const [cardHovered, setCardHovered] = useState(false);

  return (
    <div
      // Only set card hover from the card itself, never from button interactions
      onMouseEnter={() => setCardHovered(true)}
      onMouseLeave={() => setCardHovered(false)}
      style={{
        background: cardHovered ? "rgba(9,20,46,0.90)" : "rgba(11,22,40,0.72)",
        border: `1px solid ${cardHovered ? "rgba(24,119,242,0.24)" : "rgba(59,158,255,0.08)"}`,
        borderRadius: "16px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)",
        transform: cardHovered ? "translateY(-6px)" : "translateY(0)",
        boxShadow: cardHovered
          ? "0 20px 60px rgba(24,119,242,0.08), 0 8px 24px rgba(0,0,0,0.5)"
          : "0 4px 24px rgba(0,0,0,0.3)",
        // Scroll-in animation
        opacity: visible ? 1 : 0,
        transitionProperty: "background, border-color, box-shadow, transform, opacity",
        transitionDuration: visible ? "0.35s, 0.35s, 0.35s, 0.35s, 0.6s" : "0s",
        transitionDelay: visible ? `${index * 0.12}s` : "0s",
        transitionTimingFunction: "cubic-bezier(0.22,1,0.36,1)",
      }}
    >
      {/* Image */}
      <div style={{ position: "relative", overflow: "hidden", height: "200px", flexShrink: 0 }}>
        <img
          src={project.image}
          alt={project.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            transition: "transform 0.5s cubic-bezier(0.4,0,0.2,1)",
            transform: cardHovered ? "scale(1.05)" : "scale(1)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            width: "28px",
            height: "28px",
            borderRadius: "50%",
            background: "rgba(2,8,23,0.85)",
            border: "1px solid rgba(59,158,255,0.18)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "'Poppins', sans-serif",
            fontSize: "11px",
            fontWeight: "600",
            color: "#7898C8",
            backdropFilter: "blur(8px)",
          }}
        >
          {String(project.id).padStart(2, "0")}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "22px", display: "flex", flexDirection: "column", gap: "10px", flex: 1 }}>

        {/* Title — Poppins SemiBold per PRD */}
        <h3
          style={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: "600",
            fontSize: "15px",
            color: "#F0F6FF",
            margin: 0,
            lineHeight: "1.35",
            letterSpacing: "-0.01em",
          }}
        >
          {project.title}
        </h3>

        {/* Description — Inter Regular per PRD */}
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: "400",
            fontSize: "13px",
            color: "#7898C8",
            lineHeight: "1.7",
            margin: 0,
            flex: 1,
          }}
        >
          {project.description}
        </p>

        {/* Tech Stack — icon only, stacked circles */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginTop: "10px",
            paddingLeft: "6px",
            minHeight: "42px",
          }}
        >
          {project.stack.map((tech, i) => (
            <StackChip
              key={tech}
              tech={tech}
              index={i}
              total={project.stack.length}
              cardHovered={cardHovered}
            />
          ))}
        </div>

        {/* Buttons — Inter Medium per PRD, taller padding */}
        <div style={{ display: "flex", gap: "10px", marginTop: "6px" }}>

          {/* Primary — Live Site */}
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setBtnLiveHovered(true)}
            onMouseLeave={() => setBtnLiveHovered(false)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              // Taller top-bottom padding
              padding: "12px 0",
              background: btnLiveHovered ? "#0D5BD1" : "#1877F2",
              color: "#F0F6FF",
              borderRadius: "8px",
              fontFamily: "'Inter', sans-serif",
              fontSize: "13px",
              fontWeight: "500",
              letterSpacing: "0.01em",
              textDecoration: "none",
              transition: "background 0.22s ease, transform 0.22s ease, box-shadow 0.22s ease",
              transform: btnLiveHovered ? "translateY(-1px)" : "translateY(0)",
              boxShadow: btnLiveHovered ? "0 6px 20px rgba(24,119,242,0.30)" : "none",
              flex: 1,
              cursor: "pointer",
            }}
          >
            <ExternalIcon />
            Live Site
          </a>

          {/* Secondary — GitHub */}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setBtnGithubHovered(true)}
            onMouseLeave={() => setBtnGithubHovered(false)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              // Taller top-bottom padding
              padding: "12px 0",
              background: "transparent",
              color: btnGithubHovered ? "#A8C4F0" : "#7898C8",
              border: `1px solid ${btnGithubHovered ? "rgba(59,158,255,0.45)" : "rgba(59,158,255,0.15)"}`,
              borderRadius: "8px",
              fontFamily: "'Inter', sans-serif",
              fontSize: "13px",
              fontWeight: "500",
              letterSpacing: "0.01em",
              textDecoration: "none",
              transition: "color 0.22s ease, border-color 0.22s ease, transform 0.22s ease",
              transform: btnGithubHovered ? "translateY(-1px)" : "translateY(0)",
              flex: 1,
              cursor: "pointer",
            }}
          >
            <GitHubIcon />
            GitHub
          </a>

        </div>
      </div>
    </div>
  );
}

// Custom hook — fires once when element enters viewport
function useInView(ref, threshold = 0.12) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
  return visible;
}

function AnimatedSection({ children, delay = 0, style = {} }) {
  const ref = useRef(null);
  const visible = useInView(ref);
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.7s cubic-bezier(0.22,1,0.36,1) ${delay}s, transform 0.7s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export default function PastWork() {
  const sectionRef = useRef(null);
  const sectionVisible = useInView(sectionRef, 0.05);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Inter:wght@400;500;600&display=swap');

        @keyframes accentBarGrow {
          from { width: 0; opacity: 0; }
          to   { width: 44px; opacity: 1; }
        }

        .accent-bar-animated {
          width: 44px;
          height: 2px;
          background: linear-gradient(90deg, #1877F2, #3B9EFF);
          border-radius: 2px;
          margin: 18px auto 0;
          animation: accentBarGrow 0.6s 0.45s cubic-bezier(0.22,1,0.36,1) both;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }
        @media (max-width: 768px) {
          .projects-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <section
          id="projects"
        ref={sectionRef}
        style={{
          background: "#09142E",
          minHeight: "100vh",
          padding: "96px 24px",
          boxSizing: "border-box",
        }}
      >
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

          {/* Heading — animates in on scroll */}
          <AnimatedSection delay={0} style={{ textAlign: "center", marginBottom: "64px" }}>
            <h2
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: "700",
                fontSize: "clamp(28px, 5vw, 50px)",
                color: "#F0F6FF",
                margin: 0,
                lineHeight: "1.15",
                letterSpacing: "-0.025em",
              }}
            >
              Featured{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #1877F2 0%, #3B9EFF 50%, #8B5CF6 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Projects
              </span>
            </h2>
            {/* Accent underline — CSS animation so it draws in */}
            {sectionVisible && <div className="accent-bar-animated" />}
          </AnimatedSection>

          {/* Cards grid */}
          <div className="projects-grid">
            {projects.map((project, index) => (
              <CardWithVisibility
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </div>

        </div>
      </section>
    </>
  );
}

// Wraps each card with its own intersection observer
function CardWithVisibility({ project, index }) {
  const ref = useRef(null);
  const visible = useInView(ref, 0.1);
  return (
    <div ref={ref}>
      <ProjectCard project={project} index={index} visible={visible} />
    </div>
  );
}