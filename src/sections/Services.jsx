import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const services = [
  {
    number: "01",
    title: "AI Agents & Automation",
    description:
      "Intelligent agents and automation that handle repetitive tasks, support customers and streamline business workflows.",
    tag: "INTELLIGENT SYSTEMS",
  },
  {
    number: "02",
    title: "Web & Mobile Development",
    description:
      "Modern websites, full-stack applications and mobile experiences designed around your users and business goals.",
    tag: "DIGITAL EXPERIENCES",
  },
  {
    number: "03",
    title: "Backend, API & Cloud Engineering",
    description:
      "Secure, scalable backend systems, APIs and cloud infrastructure built for reliable performance.",
    tag: "SCALABLE INFRASTRUCTURE",
  },
  {
    number: "04",
    title: "Custom Product Development",
    description:
      "Purpose-built software and digital products that turn your ideas and business requirements into working solutions.",
    tag: "IDEA TO PRODUCT",
  },
];

const ease = [0.22, 1, 0.36, 1];

const Services = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.12, once: false });
  const reduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 34, filter: "blur(7px)" },
    animate: isInView
      ? { opacity: 1, y: 0, filter: "blur(0px)" }
      : { opacity: 0, y: -22, filter: "blur(5px)" },
    transition: reduceMotion
      ? { duration: 0 }
      : { duration: 0.65, delay: isInView ? delay : 0, ease },
  });

  return (
    <section
      id="services"
      ref={sectionRef}
      className="services-premium relative isolate w-full overflow-hidden px-5 py-24 text-white sm:px-8 sm:py-28 lg:py-32"
      style={{ backgroundColor: "#060F23" }}
    >
      <style>{`
        .services-premium .services-glow {
          position: absolute;
          pointer-events: none;
          border-radius: 9999px;
          filter: blur(90px);
          opacity: .5;
        }
        .services-premium .service-card {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          border: 1px solid rgba(120, 164, 226, .13);
          background: linear-gradient(145deg, rgba(13, 31, 59, .92), rgba(8, 22, 44, .96));
          box-shadow: 0 16px 48px rgba(0, 0, 0, .12), inset 0 1px 0 rgba(255,255,255,.035);
          transition: transform .45s cubic-bezier(.22,1,.36,1), border-color .35s ease, box-shadow .4s ease, background .4s ease;
        }
        .services-premium .service-card::before {
          content: "";
          position: absolute;
          z-index: -1;
          inset: 0;
          opacity: 0;
          background: radial-gradient(420px circle at var(--pointer-x, 50%) var(--pointer-y, 0%), rgba(59,158,255,.14), transparent 58%);
          transition: opacity .4s ease;
        }
        .services-premium .service-card::after {
          content: "";
          position: absolute;
          top: 0;
          left: 8%;
          right: 8%;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(59,158,255,.65), rgba(139,92,246,.5), transparent);
          opacity: .55;
        }
        .services-premium .service-card:hover {
          transform: translateY(-7px);
          border-color: rgba(74, 160, 255, .38);
          box-shadow: 0 24px 64px rgba(0, 0, 0, .24), 0 0 36px rgba(24,119,242,.09), inset 0 1px 0 rgba(255,255,255,.06);
          background: linear-gradient(145deg, rgba(16, 39, 73, .98), rgba(9, 25, 50, .98));
        }
        .services-premium .service-card:hover::before { opacity: 1; }
        .services-premium .service-number {
          background: linear-gradient(135deg, rgba(59,158,255,.16), rgba(139,92,246,.12));
          border: 1px solid rgba(88,156,255,.2);
          box-shadow: inset 0 1px 0 rgba(255,255,255,.05);
        }
        .services-premium .service-arrow {
          transition: transform .3s ease, color .3s ease;
        }
        .services-premium .service-card:hover .service-arrow { transform: translate(4px,-4px); color: #F0F6FF; }
        @media (prefers-reduced-motion: reduce) {
          .services-premium .service-card,
          .services-premium .service-arrow { transition: none; }
        }
      `}</style>

      <div
        className="services-glow -top-24 -right-20 h-80 w-80"
        style={{ background: "radial-gradient(circle, rgba(24,119,242,.24), transparent 68%)" }}
      />
      <div
        className="services-glow -bottom-28 -left-20 h-96 w-96"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,.16), transparent 68%)" }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(59,158,255,.22), rgba(139,92,246,.16), transparent)" }}
      />

      <div className="relative mx-auto max-w-6xl">
        <motion.header
          className="mb-14 flex flex-col items-center text-center sm:mb-16"
          {...reveal(0)}
        >
          <p
            className="mb-5 text-[11px] font-semibold uppercase tracking-[0.24em]"
            style={{ color: "#65B4FF", fontFamily: "'Inter', sans-serif" }}
          >
            What I offer
          </p>
          <h2
            className="text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
            style={{ color: "#F0F6FF", fontFamily: "'Poppins', sans-serif" }}
          >
            Services for
            <span
              className="block bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(100deg, #55B5FF 5%, #398BFF 52%, #9B7BFF 100%)" }}
            >
              your next idea.
            </span>
          </h2>
          <div
            className="mt-7 h-px w-24"
            style={{ background: "linear-gradient(90deg, transparent, #3B9EFF, #8B5CF6, transparent)" }}
          />
        </motion.header>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6">
          {services.map((service, index) => (
            <motion.article
              key={service.number}
              className="service-card group flex min-h-[290px] flex-col rounded-[22px] p-7 sm:p-9"
              initial={reduceMotion ? false : { opacity: 0, y: 42, scale: 0.975 }}
              animate={isInView
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: -24, scale: 0.985 }}
              transition={reduceMotion
                ? { duration: 0 }
                : { duration: 0.7, delay: isInView ? 0.12 + index * 0.09 : index * 0.035, ease }}
            >
              <div className="mb-9 flex items-center justify-between">
                <span
                  className="text-[10px] font-semibold tracking-[0.2em]"
                  style={{ color: "#78A8DE", fontFamily: "'Inter', sans-serif" }}
                >
                  {service.tag}
                </span>
                <span
                  className="service-number inline-flex h-10 w-10 items-center justify-center rounded-xl text-xs font-semibold tracking-wider"
                  style={{ color: "#83C4FF", fontFamily: "'Inter', sans-serif" }}
                >
                  {service.number}
                </span>
              </div>

              <h3
                className="max-w-md text-xl font-semibold leading-snug tracking-tight sm:text-[1.55rem]"
                style={{ color: "#F0F6FF", fontFamily: "'Poppins', sans-serif" }}
              >
                {service.title}
              </h3>
              <p
                className="mt-4 max-w-lg text-sm leading-7"
                style={{ color: "#9BB2D2", fontFamily: "'Inter', sans-serif" }}
              >
                {service.description}
              </p>

              <a
                href="#contact"
                className="mt-auto inline-flex w-fit items-center gap-3 pt-9 text-sm font-semibold"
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
