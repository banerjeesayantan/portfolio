import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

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

const ease = [0.22, 1, 0.36, 1];

const Services = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.12, once: false });
  const reduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 28 },
    animate: isInView
      ? { opacity: 1, y: 0 }
      : { opacity: 0, y: -16 },
    transition: reduceMotion
      ? { duration: 0 }
      : { duration: 0.6, delay: isInView ? delay : 0, ease },
  });

  return (
    <section
      id="services"
      ref={sectionRef}
      className="services-premium relative isolate w-full overflow-hidden px-5 py-24 text-white sm:px-8 sm:py-28 lg:py-32"
      style={{ backgroundColor: "#09142E" }}
    >
      <style>{`
        .services-premium .service-grid {
          grid-auto-rows: minmax(280px, 1fr);
        }
        .services-premium .service-card {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          height: 100%;
          min-height: 280px;
          overflow: hidden;
          border: 1px solid rgba(120, 164, 226, .16);
          border-radius: 18px;
          background: transparent;
          transition: transform .35s cubic-bezier(.22,1,.36,1), border-color .3s ease, box-shadow .35s ease;
        }
        .services-premium .service-card:hover {
          transform: translateY(-5px);
          border-color: rgba(92, 169, 255, .52);
          box-shadow: 0 18px 42px rgba(0, 0, 0, .16), 0 0 24px rgba(24,119,242,.06);
        }
        .services-premium .service-index {
          color: #6FAFEF;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: .16em;
          font-variant-numeric: tabular-nums;
        }
        .services-premium .service-index-line {
          width: 28px;
          height: 1px;
          background: rgba(101, 180, 255, .55);
        }
        .services-premium .service-number {
          color: #6FAFEF;
          font-variant-numeric: tabular-nums;
          letter-spacing: .12em;
        }
        .services-premium .service-arrow {
          transition: transform .25s ease, color .25s ease;
        }
        .services-premium .service-card:hover .service-arrow {
          transform: translate(3px, -3px);
          color: #F0F6FF;
        }
        @media (prefers-reduced-motion: reduce) {
          .services-premium .service-card,
          .services-premium .service-arrow { transition: none; }
        }
      `}</style>

      <div className="relative mx-auto max-w-6xl">
        <motion.header
          className="mb-14 flex flex-col items-center text-center sm:mb-16"
          {...reveal(0)}
        >
          <p
            className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em]"
            style={{ color: "#65B4FF", fontFamily: "'Inter', sans-serif" }}
          >
            What I offer
          </p>
          <h2
            className="text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
            style={{ color: "#F0F6FF", fontFamily: "'Poppins', sans-serif" }}
          >
            Services for
            <span className="block" style={{ color: "#65AFFF" }}>
              your next idea.
            </span>
          </h2>
        </motion.header>

        <div className="service-grid grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {services.map((service, index) => (
            <motion.article
              key={service.number}
              className="service-card group p-7 sm:p-8 lg:p-9"
              initial={reduceMotion ? false : { opacity: 0, y: 34 }}
              animate={isInView
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: -18 }}
              transition={reduceMotion
                ? { duration: 0 }
                : { duration: 0.65, delay: isInView ? 0.1 + index * 0.08 : index * 0.03, ease }}
            >
              <div className="service-index mb-6 flex items-center gap-3">
                <span>{service.number}</span>
                <span className="service-index-line" aria-hidden="true" />
              </div>
              <h3
                className="max-w-md text-xl font-semibold leading-snug tracking-tight sm:text-[1.45rem]"
                style={{ color: "#F0F6FF", fontFamily: "'Poppins', sans-serif" }}
              >
                {service.title}
              </h3>
              <p
                className="mt-3 max-w-lg text-sm leading-7"
                style={{ color: "#9BB2D2", fontFamily: "'Inter', sans-serif" }}
              >
                {service.description}
              </p>

              <a
                href="#contact"
                className="mt-auto inline-flex w-fit items-center gap-3 pt-7 text-sm font-semibold"
                style={{ color: "#65B4FF", fontFamily: "'Inter', sans-serif" }}
              >
                Try Now <span className="service-arrow text-lg" aria-hidden="true">↗</span>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
