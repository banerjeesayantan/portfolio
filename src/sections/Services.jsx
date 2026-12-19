import { motion, useReducedMotion } from "framer-motion";
import { FiArrowUpRight, FiCode, FiCpu, FiCloud, FiLayers } from "react-icons/fi";
import Navbar from "../components/navBar";
import Footer from "./Footer";

const services = [
  {
    number: "01",
    title: "AI Agents & Business Automation",
    description:
      "AI agent development, chatbots, voice assistants, RAG systems, AI integrations, and intelligent workflow automation for businesses.",
    icon: FiCpu,
    tags: ["AI agents", "RAG systems", "Voice assistants", "Workflow automation"],
  },
  {
    number: "02",
    title: "Web, Mobile & Custom Software Development",
    description:
      "Custom website development, full-stack web applications, SaaS platforms, Android and iOS apps, and tailored business software.",
    icon: FiCode,
    tags: ["Web applications", "SaaS platforms", "Mobile apps", "Custom software"],
  },
  {
    number: "03",
    title: "Backend, API & Cloud Engineering",
    description:
      "Scalable backend development, database architecture, API integrations, cloud infrastructure, deployment, and application performance optimization.",
    icon: FiCloud,
    tags: ["Backend systems", "API integrations", "Cloud infrastructure", "Performance"],
  },
  {
    number: "04",
    title: "Custom Product Development",
    description:
      "Have a unique idea or business challenge? I'll help transform your requirements into a tailored digital product, from initial concept and planning to development and launch.",
    icon: FiLayers,
    tags: ["Product strategy", "Architecture", "Development", "Launch"],
  },
];

const ease = [0.22, 1, 0.36, 1];

const Services = () => {
  const reduceMotion = useReducedMotion();
  const reveal = reduceMotion
    ? { initial: false, whileInView: { opacity: 1, y: 0 } }
    : {
        initial: { opacity: 0, y: 42 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.18 },
        transition: { duration: 0.75, ease },
      };

  return (
    <main className="services-page relative min-h-screen overflow-hidden bg-[#020817] text-[#F0F6FF]">
      <style>{`
        .services-page { font-family: 'Inter', sans-serif; }
        .services-page h1, .services-page h2, .services-page h3 { font-family: 'Poppins', sans-serif; }
        .services-grid-card { background: linear-gradient(145deg, rgba(11,22,40,.92), rgba(5,14,31,.86)); border: 1px solid rgba(59,158,255,.13); }
        .services-grid-card:hover { border-color: rgba(59,158,255,.42); box-shadow: 0 24px 70px rgba(0,0,0,.24), 0 0 36px rgba(24,119,242,.08); }
        .services-link { transition: color .25s ease, gap .25s ease; }
        .services-link:hover { gap: .75rem; color: #fff; }
        .services-page ::selection { background: rgba(24,119,242,.45); color: #fff; }
        @media (prefers-reduced-motion: reduce) {
          .services-grid-card, .services-link { transition: none !important; }
        }
      `}</style>

      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-48 left-1/4 h-[34rem] w-[34rem] rounded-full bg-[#1877F2]/10 blur-[150px]" />
        <div className="absolute right-[-12rem] top-[42rem] h-[30rem] w-[30rem] rounded-full bg-[#8B5CF6]/[0.07] blur-[150px]" />
        <div className="absolute inset-x-0 top-[38rem] h-px bg-gradient-to-r from-transparent via-[#3B9EFF]/10 to-transparent" />
      </div>

      <Navbar />

      <section className="relative mx-auto flex min-h-[78vh] w-full max-w-7xl flex-col justify-center px-6 pb-20 pt-36 sm:px-10 lg:px-16">
        <motion.div {...reveal} className="max-w-4xl">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-9 bg-[#3B9EFF]" />
            <span className="text-xs font-semibold uppercase tracking-[.24em] text-[#3B9EFF]">What I Build</span>
          </div>
          <h1 className="max-w-4xl text-5xl font-bold leading-[1.08] tracking-[-.045em] sm:text-6xl lg:text-8xl">
            My <span className="bg-gradient-to-r from-[#F0F6FF] via-[#A8C4F0] to-[#3B9EFF] bg-clip-text text-transparent">Services.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-8 text-[#7898C8] sm:text-lg">
            I build AI-powered solutions, custom software, and scalable digital products that help businesses innovate, automate operations, and grow.
          </p>
          <a href="/#contact" className="mt-10 inline-flex min-h-12 items-center gap-3 rounded-lg bg-[#1877F2] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_35px_rgba(24,119,242,.2)] transition duration-300 hover:-translate-y-1 hover:bg-[#0D5BD1] hover:shadow-[0_14px_42px_rgba(24,119,242,.32)]">
            Discuss your project <FiArrowUpRight size={17} />
          </a>
        </motion.div>
        <motion.div
          {...(reduceMotion ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 0.5, duration: 1 } })}
          className="mt-20 flex items-center justify-between border-t border-white/[0.08] pt-5 text-[11px] uppercase tracking-[.18em] text-[#7898C8]/70"
        >
          <span>From idea to execution</span>
          <span>01 — 04</span>
        </motion.div>
      </section>

      <section className="relative mx-auto w-full max-w-7xl px-6 pb-28 sm:px-10 lg:px-16">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:mb-14 sm:flex-row sm:items-end">
          <motion.div {...reveal}>
            <p className="text-xs font-semibold uppercase tracking-[.22em] text-[#3B9EFF]">Capabilities</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-.035em] sm:text-4xl">Solutions built around your goals.</h2>
          </motion.div>
          <motion.p {...reveal} className="max-w-sm text-sm leading-7 text-[#7898C8]">
            Practical engineering, thoughtful product decisions, and technology selected for the problem at hand.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.number}
                initial={reduceMotion ? false : { opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.72, delay: (index % 2) * 0.12, ease }}
                className="services-grid-card group relative flex min-h-[390px] flex-col overflow-hidden rounded-2xl p-7 transition duration-500 sm:p-9"
              >
                <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[#1877F2]/[0.07] blur-[75px] transition duration-500 group-hover:bg-[#1877F2]/[0.14]" />
                <div className="relative flex items-start justify-between">
                  <span className="text-xs font-medium tracking-[.18em] text-[#3B9EFF]">{service.number} / 04</span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#3B9EFF]/20 bg-[#1877F2]/[0.08] text-[#65B2FF] transition duration-300 group-hover:scale-110 group-hover:bg-[#1877F2]/15">
                    <Icon size={22} strokeWidth={1.6} />
                  </span>
                </div>
                <h3 className="relative mt-12 max-w-lg text-2xl font-semibold leading-tight tracking-[-.03em] text-[#F0F6FF] sm:text-[1.8rem]">
                  {service.title}
                </h3>
                <p className="relative mt-5 max-w-xl text-sm leading-7 text-[#91A9CD] sm:text-[15px]">
                  {service.description}
                </p>
                <div className="relative mt-7 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1.5 text-[11px] text-[#A8C4F0]">{tag}</span>
                  ))}
                </div>
                <a href="/#contact" className="services-link relative mt-auto inline-flex w-fit items-center gap-2 pt-9 text-sm font-semibold text-[#3B9EFF]">
                  Have an idea? Let's build it together <FiArrowUpRight size={17} />
                </a>
              </motion.article>
            );
          })}
        </div>
      </section>

      <motion.section {...reveal} className="relative mx-auto mb-24 w-[calc(100%-3rem)] max-w-7xl overflow-hidden rounded-2xl border border-[#3B9EFF]/20 bg-gradient-to-br from-[#0B1D39] to-[#071329] px-7 py-14 text-center sm:px-12 sm:py-20">
        <div className="pointer-events-none absolute left-1/2 top-0 h-48 w-2/3 -translate-x-1/2 rounded-full bg-[#1877F2]/10 blur-[80px]" />
        <p className="relative text-xs font-semibold uppercase tracking-[.22em] text-[#3B9EFF]">Custom Product Development</p>
        <h2 className="relative mx-auto mt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-[-.035em] sm:text-5xl">Your idea. Your requirements. Built your way.</h2>
        <p className="relative mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#91A9CD] sm:text-base">
          Tell me what you want to create. We'll shape the requirements, choose the right approach, and turn your idea into a useful digital product.
        </p>
        <a href="/#contact" className="relative mt-8 inline-flex min-h-12 items-center gap-3 rounded-lg bg-[#1877F2] px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#0D5BD1]">
          Book a project discussion <FiArrowUpRight size={17} />
        </a>
      </motion.section>

      <Footer />
    </main>
  );
};

export default Services;
