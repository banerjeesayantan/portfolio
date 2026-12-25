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
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative overflow-hidden bg-[#060F23] px-6 py-24 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/10 blur-[120px]" />
      <div className="relative mx-auto w-full max-w-4xl">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">Frequently Asked Questions</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Have questions about working together? Here are the answers to help you get started.
          </p>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index}`;
            return (
              <div key={item.question} className="py-1">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left text-base font-medium text-white transition-colors hover:text-[#7DBBFF] sm:py-6 sm:text-lg"
                >
                  <span className="flex min-w-0 items-start gap-3">
                    <span className="shrink-0 text-sm font-semibold tabular-nums text-[#3B9EFF]">{String(index + 1).padStart(2, "0")}.</span>
                    <span>{item.question}</span>
                  </span>
                  <FiChevronDown
                    aria-hidden="true"
                    className={`h-5 w-5 shrink-0 text-[#3B9EFF] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <div
                  id={answerId}
                  hidden={!isOpen}
                  className="max-w-3xl pb-6 pl-9 pr-8 text-sm leading-7 text-slate-400 sm:text-[15px]"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <p className="text-sm text-slate-400">Still have a question or a project in mind?</p>
          <a
            href="#contact"
            className="mt-4 inline-flex items-center justify-center rounded-lg border border-blue-400/30 px-5 py-3 text-sm font-medium text-white transition hover:border-blue-300/70 hover:bg-blue-500/10"
          >
            Ask me directly <span aria-hidden="true" className="ml-2">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
