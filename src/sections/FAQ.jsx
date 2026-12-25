import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

const FAQS = [
  {
    question: "What services do you provide?",
    answer: "I build AI agents, intelligent automation systems, custom software, SaaS platforms, web and mobile applications, and scalable backend solutions tailored to business needs.",
  },
  {
    question: "How long does project delivery take?",
    answer: "Timelines depend on project scope, complexity, and requirements. Urgent delivery may be available at an additional cost, subject to availability and technical feasibility.",
  },
  {
    question: "Do you only work with your preferred technology stack?",
    answer: "No. I adapt to your existing technology stack or recommend the right technologies based on performance, scalability, security, and project requirements.",
  },
  {
    question: "How do you turn an idea into a finished product?",
    answer: "I follow a structured process covering discovery, planning, architecture, design, development, testing, deployment, and handover, with clear communication throughout.",
  },
  {
    question: "Do you work with existing applications and international clients?",
    answer: "Yes. I collaborate remotely worldwide and help improve existing applications through new features, AI integrations, performance optimization, and technical improvements.",
  },
  {
    question: "What is your refund policy?",
    answer: "Payments are non-refundable once the agreed project is completed and delivered. If exceptional circumstances, such as serious health issues, prevent me from completing the work, I'll arrange a fair refund for the uncompleted portion.",
  },
  {
    question: "Why should you choose me?",
    answer: "I combine engineering quality, practical problem-solving, and business understanding to build secure, maintainable, and scalable solutions, with transparent communication and a focus on delivering real value.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(-1);

  return (
    <section id="faq" className="relative overflow-hidden bg-[#060F23] px-5 py-20 sm:px-6 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-16 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-500/[0.08] blur-[130px]" />

      <div className="relative mx-auto w-full max-w-4xl">
        <div className="mb-12 text-center sm:mb-14">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Frequently Asked Questions
          </h2>
          <div className="mx-auto mt-5 h-1 w-14 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
        </div>

        <div className="space-y-3">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index}`;

            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "border-blue-400/30 bg-[#0B1931] shadow-[0_12px_40px_rgba(0,0,0,0.16)]"
                    : "border-white/[0.08] bg-white/[0.025] hover:border-blue-400/20 hover:bg-white/[0.04]"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="flex w-full items-center gap-4 px-4 py-5 text-left sm:gap-5 sm:px-6 sm:py-6"
                >
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-semibold tabular-nums transition-colors ${
                    isOpen ? "bg-blue-500/15 text-blue-300" : "bg-white/[0.06] text-slate-400"
                  }`}>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className={`min-w-0 flex-1 text-[15px] font-medium leading-6 transition-colors sm:text-base ${
                    isOpen ? "text-white" : "text-slate-200"
                  }`}>
                    {item.question}
                  </span>

                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen
                      ? "rotate-180 border-blue-400/30 bg-blue-500/10 text-blue-300"
                      : "border-white/10 text-slate-400"
                  }`}>
                    <FiChevronDown aria-hidden="true" className="h-4 w-4" />
                  </span>
                </button>

                <div
                  id={answerId}
                  hidden={!isOpen}
                  className="px-4 pb-5 pl-[4.25rem] pr-5 sm:px-6 sm:pb-6 sm:pl-[5.75rem]"
                >
                  <p className="max-w-3xl border-t border-white/[0.07] pt-4 text-sm leading-7 text-slate-400 sm:text-[15px]">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-12 text-center text-sm text-slate-400 sm:mt-14 sm:text-base">
          Still have a question in mind?{" "}
          <a
            href="https://portfolio-chi-five-2x4vhw5972.vercel.app/#contact"
            className="font-medium text-[#55A8FF] underline decoration-[#55A8FF]/70 underline-offset-4 transition-colors hover:text-cyan-300 hover:decoration-cyan-300"
          >
            Ask me directly
          </a>
        </p>
      </div>
    </section>
  );
};

export default FAQ;
