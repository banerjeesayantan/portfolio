import React from "react";
import { motion } from "framer-motion";

const services = [
  {
    number: "01",
    label: "AI & AUTOMATION",
    title: "AI Systems",
    description:
      "AI agents, chatbots, voice assistants and RAG knowledge systems that help your business work smarter.",
    tone: "lime",
  },
  {
    number: "02",
    label: "WEB & PRODUCT DEVELOPMENT",
    title: "Digital Products",
    description:
      "Websites, mobile apps and custom SaaS products—from the first sketch to a polished experience.",
    tone: "white",
  },
  {
    number: "03",
    label: "BACKEND & CLOUD",
    title: "Connected Systems",
    description:
      "APIs, databases, integrations and cloud infrastructure built to keep your product secure and scalable.",
    tone: "cyan",
  },
];

const cardColors = {
  lime: { background: "#B7FF00", color: "#19172B" },
  white: { background: "#FFFFFF", color: "#19172B" },
  cyan: { background: "#12B9E8", color: "#101A35" },
};

const Services = () => (
  <section
    id="services"
    className="relative isolate overflow-hidden px-5 py-20 sm:px-8 sm:py-24 lg:py-28"
    style={{ backgroundColor: "#4024C8", color: "#FFFFFF" }}
  >
    <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 48% 68%, rgba(112,75,255,.58), transparent 60%)",
        }}
      />
      <svg
        className="absolute -right-28 top-16 h-[470px] w-[260px] opacity-80 sm:right-[2%] sm:top-12 sm:h-[540px]"
        viewBox="0 0 260 540"
        fill="none"
      >
        <path
          d="M205 0C110 80 152 190 190 275C235 375 150 450 34 540"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M90 260C128 205 195 205 211 248C231 302 173 333 135 308"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
          opacity=".72"
        />
      </svg>
    </div>

    <div className="mx-auto max-w-6xl">
      <motion.header
        className="mx-auto max-w-[650px] text-center"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-[10px] font-medium uppercase tracking-[.24em] text-white/75 sm:text-xs">
          WHAT TO BUILD
        </p>
        <h2
          className="mx-auto mt-4 max-w-[620px] text-[36px] font-semibold leading-[1.06] tracking-[-.04em] sm:text-[48px] lg:text-[58px]"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          Then, let's create
          <span className="block">something that works.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-[510px] text-[13px] leading-[1.65] text-white/80 sm:text-[15px]">
          From intelligent automation to complete digital products, I turn
          business needs into useful, well-engineered technology.
        </p>
      </motion.header>

      <div className="mx-auto mt-7 flex max-w-[650px] flex-wrap justify-center gap-2">
        {["AI & Automation", "Web & Mobile", "Backend & Cloud", "Custom Software"].map(
          (item) => (
            <span
              key={item}
              className="rounded-full border border-white/[.08] bg-white/[.09] px-4 py-2 text-[11px] font-medium text-white/90 sm:px-5 sm:text-xs"
            >
              {item}
            </span>
          )
        )}
      </div>

      <div className="mx-auto mt-12 grid max-w-[980px] grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-3 sm:items-center sm:gap-0">
        {services.map((service, index) => (
          <motion.article
            key={service.number}
            className="relative flex min-h-[218px] flex-col justify-between rounded-[24px] p-6 shadow-[0_22px_55px_rgba(25,10,95,.22)] sm:min-h-[240px] sm:rounded-[26px] sm:p-7 lg:min-h-[250px] lg:p-8"
            style={{
              ...cardColors[service.tone],
              zIndex: index === 1 ? 3 : 2,
              rotate:
                typeof window === "undefined" || window.innerWidth < 640
                  ? "0deg"
                  : index === 0
                    ? "-5deg"
                    : index === 2
                      ? "5deg"
                      : "0deg",
              scale: index === 1 ? 1.035 : 1,
              marginInline: index === 1 ? "-5px" : "0",
            }}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{
              opacity: 1,
              y: 0,
              rotate: index === 0 ? -5 : index === 2 ? 5 : 0,
            }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{
              duration: 0.65,
              delay: index * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -7, rotate: 0, scale: 1.045 }}
          >
            <div>
              <div className="mb-7 flex items-center justify-between gap-3">
                <span className="text-[9px] font-semibold tracking-[.17em] opacity-60 sm:text-[10px]">
                  {service.label}
                </span>
                <span className="text-[11px] font-medium opacity-50">
                  {service.number}
                </span>
              </div>
              <h3
                className="text-[27px] font-semibold leading-none tracking-[-.045em] sm:text-[30px] lg:text-[34px]"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {service.title}
              </h3>
              <p className="mt-3 max-w-[290px] text-[13px] leading-[1.55] opacity-[.78] sm:text-sm">
                {service.description}
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2 text-[9px] font-semibold tracking-[.17em] opacity-50">
              <span className="h-px w-6" style={{ background: "currentColor" }} />
              {service.number} / 03
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
