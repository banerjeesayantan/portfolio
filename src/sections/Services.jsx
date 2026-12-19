import React from "react";
import { motion } from "framer-motion";
import {
  FaRobot,
  FaCode,
  FaServer,
  FaLayerGroup,
} from "react-icons/fa";
import { FiArrowUpRight, FiCheck } from "react-icons/fi";

const services = [
  {
    number: "01",
    icon: <FaRobot />,
    title: "AI Agents & Business Automation",
    description:
      "Practical AI systems that take repetitive work off your team's plate and make business processes faster.",
    includes: [
      "AI agents, chatbots & voice assistants",
      "Retrieval-Augmented Generation (RAG)",
      "AI integrations with your existing tools",
      "Intelligent workflow automation",
    ],
    tag: "AI-powered systems",
  },
  {
    number: "02",
    icon: <FaCode />,
    title: "Web, Mobile & Custom Software",
    description:
      "Reliable digital products built around your users, workflows, and business goals—not generic templates.",
    includes: [
      "Custom websites & full-stack web apps",
      "SaaS platforms and dashboards",
      "Android & iOS applications",
      "Tailored business software",
    ],
    tag: "Product development",
  },
  {
    number: "03",
    icon: <FaServer />,
    title: "Backend, API & Cloud Engineering",
    description:
      "The engineering foundation behind fast, secure, scalable products that stay dependable as they grow.",
    includes: [
      "Scalable backend & database architecture",
      "API design and third-party integrations",
      "Cloud infrastructure & deployment",
      "Performance and reliability optimization",
    ],
    tag: "Systems engineering",
  },
  {
    number: "04",
    icon: <FaLayerGroup />,
    title: "Custom Product Development",
    description:
      "From an early idea to a working product, turn a specific business challenge into software built for the job.",
    includes: [
      "Product discovery & technical planning",
      "Architecture and solution design",
      "End-to-end design and development",
      "Launch support and iteration",
    ],
    tag: "Idea to launch",
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="relative overflow-hidden py-24 sm:py-28 text-white"
      style={{ backgroundColor: "#09142E" }}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -top-28 right-[-8rem] h-96 w-96 rounded-full blur-[120px]"
          style={{ background: "rgba(24,119,242,0.13)" }}
        />
        <div
          className="absolute bottom-0 left-[-8rem] h-80 w-80 rounded-full blur-[120px]"
          style={{ background: "rgba(59,158,255,0.08)" }}
        />
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(120,152,200,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(120,152,200,0.12) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "linear-gradient(to bottom, black, transparent 85%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <motion.div
          className="mb-12 max-w-3xl sm:mb-16"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p
            className="mb-4 text-xs font-semibold uppercase tracking-[0.24em]"
            style={{ color: "#3B9EFF" }}
          >
            What I Can Help You Build
          </p>
          <h2
            className="text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
            style={{ fontFamily: "'Poppins', sans-serif", color: "#F0F6FF" }}
          >
            Services that turn
            <span className="block" style={{ color: "#3B9EFF" }}>
              ideas into impact.
            </span>
          </h2>
          <p
            className="mt-6 max-w-2xl text-sm leading-7 sm:text-base"
            style={{ color: "#9AB1D2" }}
          >
            I work across AI, software, and infrastructure to solve real business
            problems—from automating a process to engineering a complete product.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2">
          {services.map((service, index) => (
            <motion.article
              key={service.number}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 sm:p-8"
              style={{
                background: "linear-gradient(145deg, rgba(14,31,59,0.96), rgba(8,20,42,0.92))",
                border: "1px solid rgba(120,152,200,0.16)",
                boxShadow: "0 18px 55px rgba(0,0,0,0.16)",
              }}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{
                duration: 0.6,
                delay: index * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6, borderColor: "rgba(59,158,255,0.42)" }}
            >
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "rgba(24,119,242,0.22)" }}
              />
              <div className="relative flex items-start justify-between gap-4">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl text-xl"
                  style={{
                    color: "#55A9FF",
                    background: "rgba(24,119,242,0.13)",
                    border: "1px solid rgba(59,158,255,0.22)",
                  }}
                >
                  {service.icon}
                </div>
                <span
                  className="text-sm font-semibold tracking-[0.16em]"
                  style={{ color: "rgba(120,152,200,0.55)" }}
                >
                  {service.number}
                </span>
              </div>

              <div className="relative mt-7">
                <p
                  className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em]"
                  style={{ color: "#3B9EFF" }}
                >
                  {service.tag}
                </p>
                <h3
                  className="max-w-md text-xl font-bold leading-snug sm:text-2xl"
                  style={{ color: "#F0F6FF", fontFamily: "'Poppins', sans-serif" }}
                >
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-7" style={{ color: "#91A9CC" }}>
                  {service.description}
                </p>
              </div>

              <ul className="relative mt-6 grid gap-3 border-t pt-5"
                style={{ borderColor: "rgba(120,152,200,0.14)" }}>
                {service.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-6" style={{ color: "#C2D2E8" }}>
                    <FiCheck className="mt-1 shrink-0" style={{ color: "#3B9EFF" }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl p-6 sm:mt-12 sm:flex-row sm:items-center sm:p-8"
          style={{
            background: "linear-gradient(110deg, rgba(24,119,242,0.16), rgba(14,31,59,0.72))",
            border: "1px solid rgba(59,158,255,0.24)",
          }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <h3 className="text-xl font-bold sm:text-2xl" style={{ color: "#F0F6FF" }}>
              Have an idea? Let’s build it together.
            </h3>
            <p className="mt-2 text-sm leading-6" style={{ color: "#9AB1D2" }}>
              Tell me what you’re working on and where you need a hand.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-lg px-5 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-1"
            style={{
              color: "#FFFFFF",
              background: "#1877F2",
              boxShadow: "0 8px 28px rgba(24,119,242,0.22)",
            }}
          >
            Book a Conversation <FiArrowUpRight className="text-lg" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
