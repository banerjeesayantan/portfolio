import React from "react";
import { motion } from "framer-motion";

const services = [
  {
    number: "01",
    title: "AI Agents & Automation",
    description:
      "Intelligent AI agents, chatbots, voice assistants, RAG systems and workflow automation that reduce repetitive work and make business processes more effective.",
    capabilities: "AI agents · Chatbots · Voice AI · RAG · Workflow automation",
  },
  {
    number: "02",
    title: "Web & Mobile Development",
    description:
      "Fast, responsive websites and full-stack applications, from customer-facing platforms to mobile experiences built around real user needs.",
    capabilities: "Websites · Full-stack apps · SaaS · Android · iOS",
  },
  {
    number: "03",
    title: "Backend, API & Cloud Engineering",
    description:
      "Reliable backend systems and integrations designed for performance, security and scale, with clean APIs and dependable infrastructure.",
    capabilities: "Backend systems · APIs · Databases · Cloud · Integrations",
  },
  {
    number: "04",
    title: "Custom Software & Product Development",
    description:
      "Turn an idea or business challenge into a practical digital product, with thoughtful planning, engineering and a clear path to launch.",
    capabilities: "Product strategy · Custom software · Architecture · Launch",
  },
];

const Services = () => (
  <section
    id="services"
    className="relative w-full overflow-hidden px-5 py-20 text-white sm:px-8 sm:py-24 lg:py-28"
    style={{ backgroundColor: "#060F23" }}
  >
    <div className="mx-auto max-w-6xl">
      <motion.header
        className="mb-12 max-w-3xl sm:mb-16"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <p
          className="mb-4 text-xs font-semibold uppercase tracking-[0.18em]"
          style={{ color: "#3B9EFF", fontFamily: "'Inter', sans-serif" }}
        >
          What I do
        </p>
        <h2
          className="text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
          style={{ color: "#F0F6FF", fontFamily: "'Poppins', sans-serif" }}
        >
          Services built around
          <span className="block" style={{ color: "#3B9EFF" }}>
            your next big idea.
          </span>
        </h2>
        <p
          className="mt-5 max-w-2xl text-sm leading-7 sm:text-base"
          style={{ color: "#7898C8", fontFamily: "'Inter', sans-serif" }}
        >
          From intelligent automation to scalable software, I build technology
          that solves practical problems and helps businesses move forward.
        </p>
      </motion.header>

      <div className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
        {services.map((service, index) => (
          <motion.article
            key={service.number}
            className="group border-t py-7 sm:py-9"
            style={{ borderColor: "rgba(59,158,255,0.20)" }}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.6,
              delay: (index % 2) * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="mb-5 flex items-center justify-between">
              <span
                className="text-xs font-semibold tracking-[0.16em]"
                style={{ color: "#3B9EFF", fontFamily: "'Inter', sans-serif" }}
              >
                {service.number}
              </span>
              <span
                className="h-px w-10 transition-all duration-500 group-hover:w-16"
                style={{ backgroundColor: "#1877F2" }}
              />
            </div>
            <h3
              className="text-xl font-semibold tracking-tight transition-colors duration-300 sm:text-2xl"
              style={{ color: "#F0F6FF", fontFamily: "'Poppins', sans-serif" }}
            >
              {service.title}
            </h3>
            <p
              className="mt-3 max-w-xl text-sm leading-7"
              style={{ color: "#7898C8", fontFamily: "'Inter', sans-serif" }}
            >
              {service.description}
            </p>
            <p
              className="mt-5 text-[11px] font-medium leading-6 tracking-wide sm:text-xs"
              style={{ color: "#A8C4F0", fontFamily: "'Inter', sans-serif" }}
            >
              {service.capabilities}
            </p>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
