import React from "react";
import { motion } from "framer-motion";

const services = [
  {
    number: "01",
    title: "AI Agents & Automation",
    description:
      "Intelligent agents and automation that handle repetitive tasks, support customers and streamline business workflows.",
  },
  {
    number: "02",
    title: "Web & Mobile Development",
    description:
      "Modern websites, full-stack applications and mobile experiences designed around your users and business goals.",
  },
  {
    number: "03",
    title: "Backend, API & Cloud Engineering",
    description:
      "Secure, scalable backend systems, APIs and cloud infrastructure built for reliable performance.",
  },
  {
    number: "04",
    title: "Custom Product Development",
    description:
      "Purpose-built software and digital products that turn your ideas and business requirements into working solutions.",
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
        className="mb-12 flex flex-col items-center text-center sm:mb-16"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex flex-col items-center text-center">
          <p
            className="mb-4 text-xs font-semibold uppercase tracking-[0.18em]"
            style={{ color: "#3B9EFF", fontFamily: "'Inter', sans-serif" }}
          >
            What I offer
          </p>
          <h2
            className="text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
            style={{ color: "#F0F6FF", fontFamily: "'Poppins', sans-serif" }}
          >
            Services for
            <span className="block" style={{ color: "#3B9EFF" }}>
              your next idea.
            </span>
          </h2>
        </div>
      </motion.header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
        {services.map((service, index) => (
          <motion.article
            key={service.number}
            className="group flex min-h-56 flex-col rounded-2xl p-6 transition-colors duration-300 sm:p-8"
            style={{ backgroundColor: "#0B1A34" }}
            whileHover={{ y: -4, backgroundColor: "#102344" }}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.6,
              delay: index * 0.07,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span
              className="mb-8 block text-xs font-semibold tracking-[0.16em]"
              style={{ color: "#3B9EFF", fontFamily: "'Inter', sans-serif" }}
            >
              {service.number}
            </span>
            <h3
              className="text-xl font-semibold leading-snug tracking-tight sm:text-2xl"
              style={{ color: "#F0F6FF", fontFamily: "'Poppins', sans-serif" }}
            >
              {service.title}
            </h3>
            <p
              className="mt-3 max-w-xl text-sm leading-7"
              style={{ color: "#A8BBD8", fontFamily: "'Inter', sans-serif" }}
            >
              {service.description}
            </p>
            <a
              href="#contact"
              className="mt-auto inline-flex w-fit items-center gap-2 pt-7 text-sm font-semibold transition-colors duration-300 group-hover:text-white"
              style={{ color: "#3B9EFF", fontFamily: "'Inter', sans-serif" }}
            >
              Let's discuss your project <span aria-hidden="true">↗</span>
            </a>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
