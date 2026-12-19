import React from "react";
import { motion } from "framer-motion";

const serviceGroups = [
  {
    number: "01",
    title: "Think",
    subtitle: "AI & AUTOMATION",
    description:
      "AI agents, chatbots, voice assistants and knowledge systems that take repetitive work off your team's plate.",
    tone: "lime",
  },
  {
    number: "02",
    title: "Create",
    subtitle: "WEB & PRODUCT DEVELOPMENT",
    description:
      "Websites, mobile experiences and custom SaaS products shaped around your idea and the people who use it.",
    tone: "light",
  },
  {
    number: "03",
    title: "Connect",
    subtitle: "BACKEND & CLOUD ENGINEERING",
    description:
      "Secure APIs, thoughtful database architecture and reliable cloud infrastructure that keep everything running.",
    tone: "blue",
  },
];

const tones = {
  lime: {
    background: "#B7FF00",
    color: "#17152A",
  },
  light: {
    background: "#FFFFFF",
    color: "#17152A",
  },
  blue: {
    background: "#12B9E8",
    color: "#101A35",
  },
};

const Services = () => (
  <section
    id="services"
    className="relative isolate overflow-hidden px-5 py-24 sm:px-8 sm:py-28"
    style={{ background: "#4326C8", color: "#FFFFFF" }}
  >
    <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <div
        className="absolute inset-0 opacity-50"
        style={{
          background:
            "radial-gradient(ellipse at 50% 72%, rgba(120,82,255,.72) 0%, rgba(67,38,200,0) 58%)",
        }}
      />
      <svg
        className="absolute -right-12 top-12 h-[560px] w-[280px] opacity-70 sm:right-[4%] sm:top-20"
        viewBox="0 0 280 560"
        fill="none"
      >
        <path
          d="M220 0C110 90 165 205 205 300C250 408 145 460 38 560"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M120 260C165 205 230 220 236 270C242 320 190 342 150 320"
          stroke="#B7FF00"
          strokeWidth="3"
          strokeLinecap="round"
          opacity=".8"
        />
      </svg>
    </div>

    <div className="mx-auto max-w-6xl">
      <motion.div
        className="mx-auto max-w-2xl text-center"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-[10px] font-medium uppercase tracking-[.28em] text-white/70 sm:text-xs">
          WHAT I BUILD
        </p>
        <h2
          className="mx-auto mt-5 max-w-xl text-4xl font-semibold leading-[1.04] tracking-[-.045em] sm:text-5xl lg:text-[58px]"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          A complete product.
          <span className="block">Not just a piece of code.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-sm leading-6 text-white/75 sm:text-base sm:leading-7">
          From the first idea to a product people can use, I bring the right
          technology, design and engineering together.
        </p>
      </motion.div>

      <div className="mx-auto mt-8 flex max-w-2xl flex-wrap items-center justify-center gap-2">
        {["AI & Automation", "Web & Mobile", "Backend & Cloud", "SaaS Products"].map(
          (item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 bg-white/[.08] px-4 py-2 text-[11px] text-white/90 backdrop-blur-sm sm:text-xs"
            >
              {item}
            </span>
          )
        )}
      </div>

      <div className="relative mx-auto mt-12 grid max-w-5xl gap-4 sm:mt-16 sm:grid-cols-3 sm:items-center sm:gap-0">
        {serviceGroups.map((service, index) => (
          <motion.article
            key={service.number}
            className="relative flex min-h-[230px] flex-col justify-between rounded-[26px] p-7 shadow-[0_24px_55px_rgba(24,10,100,.2)] sm:min-h-[250px] sm:p-8"
            style={{
              ...tones[service.tone],
              zIndex: index === 1 ? 3 : 2,
              rotate: index === 0 ? "-5deg" : index === 2 ? "5deg" : "0deg",
              scale: index === 1 ? 1.04 : 1,
            }}
            initial={{ opacity: 0, y: 38, rotate: 0 }}
            whileInView={{
              opacity: 1,
              y: 0,
              rotate: index === 0 ? -5 : index === 2 ? 5 : 0,
            }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.7,
              delay: index * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -9, rotate: 0, scale: 1.05 }}
          >
            <div>
              <div className="mb-8 flex items-center justify-between">
                <span className="text-[10px] font-semibold tracking-[.2em] opacity-60">
                  {service.subtitle}
                </span>
                <span className="text-xs font-medium opacity-55">
                  {service.number}
                </span>
              </div>
              <h3
                className="text-3xl font-semibold tracking-[-.04em] sm:text-[34px]"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                {service.title}
              </h3>
              <p className="mt-3 max-w-[290px] text-sm leading-6 opacity-80">
                {service.description}
              </p>
            </div>
            <div className="mt-7 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.18em] opacity-55">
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
