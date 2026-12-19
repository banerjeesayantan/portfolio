import React from "react";
import { motion } from "framer-motion";
import {
  FaRobot,
  FaCode,
  FaServer,
  FaLayerGroup,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";

const services = [
  {
    number: "01",
    eyebrow: "INTELLIGENT AUTOMATION",
    title: "AI Agents & Automation",
    description:
      "Make your business work smarter with AI assistants that understand requests, connect your tools, and handle repetitive workflows.",
    points: ["AI agents & chatbots", "Voice assistants", "RAG knowledge systems", "Workflow automation"],
    icon: <FaRobot />,
    visual: "agent",
    visualLabel: "AI WORKFLOW",
  },
  {
    number: "02",
    eyebrow: "DIGITAL EXPERIENCES",
    title: "Websites & Web Applications",
    description:
      "Turn your idea into a fast, intuitive digital experience—from a high-impact website to a full-stack application.",
    points: ["Business websites", "Full-stack web apps", "SaaS dashboards", "Responsive interfaces"],
    icon: <FaCode />,
    visual: "web",
    visualLabel: "PRODUCT INTERFACE",
  },
  {
    number: "03",
    eyebrow: "ENGINEERING & INFRASTRUCTURE",
    title: "Backend, API & Cloud",
    description:
      "Build the reliable foundation your product needs with secure services, connected systems, and infrastructure that scales.",
    points: ["Backend architecture", "API development & integrations", "Database design", "Cloud deployment & optimization"],
    icon: <FaServer />,
    visual: "backend",
    visualLabel: "SYSTEM ARCHITECTURE",
  },
  {
    number: "04",
    eyebrow: "END-TO-END BUILD",
    title: "Custom Software & SaaS Products",
    description:
      "Bring a business challenge or product idea to life with a solution designed around the way you actually work.",
    points: ["Product planning", "Custom business software", "MVP & SaaS development", "Launch and iteration"],
    icon: <FaLayerGroup />,
    visual: "product",
    visualLabel: "FROM IDEA TO LAUNCH",
  },
];

const ServiceVisual = ({ type, label }) => {
  if (type === "agent") {
    return (
      <div className="relative flex h-full min-h-[210px] items-center justify-center overflow-hidden p-5 sm:min-h-[250px]">
        <div className="absolute h-40 w-40 rounded-full blur-3xl" style={{ background: "rgba(59,158,255,.16)" }} />
        <div className="relative w-full max-w-[390px] rounded-xl border p-4 sm:p-5" style={{ background: "rgba(5,15,35,.82)", borderColor: "rgba(110,160,220,.22)" }}>
          <div className="mb-5 flex items-center justify-between">
            <span className="text-[10px] font-semibold tracking-[.2em]" style={{ color: "#8EBBEA" }}>{label}</span>
            <span className="flex items-center gap-2 text-[10px]" style={{ color: "#71D6A3" }}><span className="h-1.5 w-1.5 rounded-full" style={{ background: "#71D6A3" }} /> ACTIVE</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg text-lg" style={{ color: "#7FC1FF", background: "rgba(59,158,255,.14)" }}><FaRobot /></div>
            <div className="flex-1 rounded-lg border px-3 py-2 text-xs" style={{ borderColor: "rgba(110,160,220,.18)", color: "#D8E8FA", background: "rgba(255,255,255,.035)" }}>How can I help your team today?</div>
          </div>
          <div className="my-4 ml-5 h-7 border-l" style={{ borderColor: "rgba(59,158,255,.38)" }} />
          <div className="grid grid-cols-2 gap-2">
            {["Understand request", "Retrieve knowledge", "Run workflow", "Return result"].map((item, i) => (
              <div key={item} className="rounded-md border px-2 py-2 text-[10px] sm:text-xs" style={{ borderColor: "rgba(110,160,220,.18)", color: i === 3 ? "#8ED9B0" : "#AFC8E7", background: "rgba(255,255,255,.025)" }}>{item}</div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === "web") {
    return (
      <div className="relative flex h-full min-h-[210px] items-center justify-center overflow-hidden p-5 sm:min-h-[250px]">
        <div className="absolute h-44 w-44 rounded-full blur-3xl" style={{ background: "rgba(59,158,255,.14)" }} />
        <div className="relative w-full max-w-[390px] overflow-hidden rounded-xl border" style={{ background: "#0B1A34", borderColor: "rgba(110,160,220,.22)", boxShadow: "0 20px 50px rgba(0,0,0,.25)" }}>
          <div className="flex items-center gap-1.5 border-b px-3 py-2" style={{ borderColor: "rgba(110,160,220,.16)" }}>
            {[1,2,3].map(n => <span key={n} className="h-1.5 w-1.5 rounded-full" style={{ background: "rgba(160,190,225,.45)" }} />)}
            <div className="ml-3 h-2 w-24 rounded-full" style={{ background: "rgba(160,190,225,.15)" }} />
          </div>
          <div className="grid grid-cols-[1.05fr_.95fr] gap-3 p-4 sm:p-5">
            <div className="flex flex-col justify-center">
              <div className="mb-2 h-1.5 w-12 rounded-full" style={{ background: "#3B9EFF" }} />
              <div className="h-3 w-full rounded-sm" style={{ background: "#DCEBFA" }} />
              <div className="mt-1.5 h-3 w-4/5 rounded-sm" style={{ background: "#DCEBFA" }} />
              <div className="mt-3 h-2 w-full rounded-sm" style={{ background: "rgba(160,190,225,.35)" }} />
              <div className="mt-1.5 h-2 w-5/6 rounded-sm" style={{ background: "rgba(160,190,225,.25)" }} />
              <div className="mt-4 h-6 w-20 rounded-md" style={{ background: "#1877F2" }} />
            </div>
            <div className="flex items-center justify-center rounded-lg p-3" style={{ background: "linear-gradient(145deg, rgba(59,158,255,.25), rgba(24,119,242,.05))" }}>
              <div className="w-full rounded-lg border p-3" style={{ background: "rgba(6,17,38,.78)", borderColor: "rgba(150,190,235,.2)" }}>
                <div className="mb-3 h-14 rounded-md" style={{ background: "linear-gradient(135deg, rgba(59,158,255,.55), rgba(24,119,242,.12))" }} />
                <div className="h-2 w-4/5 rounded" style={{ background: "rgba(220,235,250,.65)" }} />
                <div className="mt-2 h-2 w-3/5 rounded" style={{ background: "rgba(160,190,225,.3)" }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "backend") {
    return (
      <div className="relative flex h-full min-h-[210px] items-center justify-center overflow-hidden p-5 sm:min-h-[250px]">
        <div className="absolute h-44 w-44 rounded-full blur-3xl" style={{ background: "rgba(59,158,255,.13)" }} />
        <div className="relative grid w-full max-w-[390px] grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3">
          <div className="space-y-3">
            {["Client apps", "Admin portal"].map(x => <div key={x} className="rounded-lg border px-2 py-3 text-center text-[10px] sm:text-xs" style={{ background: "rgba(5,15,35,.82)", borderColor: "rgba(110,160,220,.2)", color: "#BFD7F2" }}>{x}</div>)}
          </div>
          <div className="flex flex-col items-center gap-3 text-[10px]" style={{ color: "#5BAEFF" }}>
            <span className="h-px w-7 sm:w-10" style={{ background: "#3B9EFF" }} />
            <span className="h-px w-7 sm:w-10" style={{ background: "#3B9EFF" }} />
            <span className="h-px w-7 sm:w-10" style={{ background: "#3B9EFF" }} />
          </div>
          <div className="space-y-2">
            <div className="rounded-lg border p-3 text-center" style={{ background: "rgba(24,119,242,.13)", borderColor: "rgba(59,158,255,.35)" }}>
              <FaServer className="mx-auto mb-2 text-xl" style={{ color: "#75BBFF" }} />
              <p className="text-xs font-semibold" style={{ color: "#E1EEFC" }}>API Layer</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {["Database", "Cloud"].map(x => <div key={x} className="rounded-md border px-1 py-2 text-center text-[10px]" style={{ background: "rgba(5,15,35,.82)", borderColor: "rgba(110,160,220,.2)", color: "#AFC8E7" }}>{x}</div>)}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full min-h-[210px] items-center justify-center overflow-hidden p-5 sm:min-h-[250px]">
      <div className="absolute h-44 w-44 rounded-full blur-3xl" style={{ background: "rgba(59,158,255,.14)" }} />
      <div className="relative w-full max-w-[390px] rounded-xl border p-4 sm:p-5" style={{ background: "rgba(5,15,35,.82)", borderColor: "rgba(110,160,220,.22)" }}>
        <div className="mb-5 flex items-center justify-between">
          <span className="text-[10px] font-semibold tracking-[.2em]" style={{ color: "#8EBBEA" }}>{label}</span>
          <span className="text-[10px]" style={{ color: "#7FC1FF" }}>BUILD / SHIP / IMPROVE</span>
        </div>
        <div className="flex items-center gap-2">
          {["IDEA", "DESIGN", "BUILD", "LAUNCH"].map((step, i) => (
            <React.Fragment key={step}>
              <div className="flex flex-1 flex-col items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border text-xs font-semibold" style={{ borderColor: i === 3 ? "rgba(113,214,163,.5)" : "rgba(59,158,255,.35)", color: i === 3 ? "#8ED9B0" : "#83C2FF", background: "rgba(59,158,255,.08)" }}>{String(i + 1).padStart(2, "0")}</div>
                <span className="text-[9px] tracking-wider sm:text-[10px]" style={{ color: "#AFC8E7" }}>{step}</span>
              </div>
              {i < 3 && <span className="mb-5 h-px flex-1" style={{ background: "rgba(59,158,255,.35)" }} />}
            </React.Fragment>
          ))}
        </div>
        <div className="mt-5 h-1.5 overflow-hidden rounded-full" style={{ background: "rgba(150,190,235,.12)" }}><div className="h-full w-4/5 rounded-full" style={{ background: "linear-gradient(90deg,#1877F2,#69B7FF)" }} /></div>
      </div>
    </div>
  );
};

const Services = () => (
  <section id="services" className="relative overflow-hidden py-24 text-white sm:py-28" style={{ backgroundColor: "#09142E" }}>
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className="absolute -right-28 -top-24 h-80 w-80 rounded-full blur-[110px]" style={{ background: "rgba(24,119,242,.12)" }} />
      <div className="absolute -bottom-28 -left-24 h-80 w-80 rounded-full blur-[110px]" style={{ background: "rgba(59,158,255,.08)" }} />
    </div>

    <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
      <motion.div
        className="mb-12 max-w-3xl sm:mb-16"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="mb-4 text-xs font-semibold uppercase tracking-[.24em]" style={{ color: "#65B4FF" }}>Services / What I Build</p>
        <h2 className="text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl" style={{ fontFamily: "'Poppins', sans-serif", color: "#F0F6FF" }}>
          Services built to
          <span className="block" style={{ color: "#65B4FF" }}>move your ideas forward.</span>
        </h2>
        <p className="mt-6 max-w-2xl text-sm leading-7 sm:text-base" style={{ color: "#9AB1D2" }}>
          From intelligent automation to complete digital products, I design and engineer technology that solves practical business problems.
        </p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2">
        {services.map((service, index) => (
          <motion.article
            key={service.number}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border"
            style={{ background: "linear-gradient(145deg, rgba(14,31,59,.96), rgba(8,20,42,.96))", borderColor: "rgba(120,152,200,.18)", boxShadow: "0 18px 55px rgba(0,0,0,.16)" }}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{ duration: 0.62, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -5, borderColor: "rgba(101,180,255,.45)" }}
          >
            <ServiceVisual type={service.visual} label={service.visualLabel} />
            <div className="flex flex-1 flex-col border-t p-6 sm:p-8" style={{ borderColor: "rgba(120,152,200,.15)" }}>
              <div className="mb-4 flex items-center justify-between gap-3">
                <span className="text-[10px] font-semibold tracking-[.2em]" style={{ color: "#65B4FF" }}>{service.eyebrow}</span>
                <span className="text-xs font-semibold tracking-[.16em]" style={{ color: "rgba(160,190,225,.55)" }}>{service.number}</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1 text-lg" style={{ color: "#72BBFF" }}>{service.icon}</span>
                <h3 className="text-xl font-bold leading-snug sm:text-2xl" style={{ color: "#F0F6FF", fontFamily: "'Poppins', sans-serif" }}>{service.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-7" style={{ color: "#9AB1D2" }}>{service.description}</p>
              <ul className="mt-5 grid gap-x-5 gap-y-2 border-t pt-5 sm:grid-cols-2" style={{ borderColor: "rgba(120,152,200,.14)" }}>
                {service.points.map(point => (
                  <li key={point} className="flex items-start gap-2 text-xs leading-6 sm:text-sm" style={{ color: "#C2D2E8" }}>
                    <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full" style={{ background: "#65B4FF" }} />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
