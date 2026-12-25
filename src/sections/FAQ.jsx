import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

const FAQS = [
  {
    question: "What kind of work can I help with?",
    answer: "I work on AI-powered applications, agentic workflows, web and custom software, backend systems, APIs, and cloud-connected products. If you have a concrete problem to solve, share the context and we can assess the right approach.",
  },
  {
    question: "Can you build a custom AI agent or automate a business workflow?",
    answer: "Yes. I can help design and build AI agents and workflow automation around a defined use case, including integrations with APIs, data sources, and existing tools. The scope depends on the problem, required reliability, and the systems involved.",
  },
  {
    question: "Do you take on freelance or contract projects?",
    answer: "Yes. I'm open to suitable freelance, contract, and product-development work. Use the contact form below to describe the goal, expected scope, and any important constraints.",
  },
  {
    question: "Can you work with an existing product or codebase?",
    answer: "Yes. I can review an existing application, understand its architecture, investigate issues, and help implement improvements or new capabilities. Access to the relevant code and a clear description of the problem help establish the scope.",
  },
  {
    question: "How does a project usually start?",
    answer: "We start with the problem and the outcome you need. From there, we clarify requirements, constraints, integrations, and priorities before agreeing on a practical scope and next steps.",
  },
  {
    question: "Do you work remotely with teams in other countries?",
    answer: "I'm open to remote collaboration across locations. Share your time zone, communication expectations, and project details in your message so we can check whether the working arrangement is a good fit.",
  },
  {
    question: "What should I include in my enquiry?",
    answer: "A short description of the problem, what you want to achieve, the type of help you need, any relevant deadline, and links or technical context you can share. You don't need a complete specification to start the conversation.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative overflow-hidden bg-[#060F23] px-6 py-24 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/10 blur-[120px]" />
      <div className="relative mx-auto w-full max-w-4xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-[#3B9EFF]">A few things worth knowing</p>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">Frequently Asked Questions</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Helpful details about working together, the kinds of problems I take on, and how to get started.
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
                  <span>{item.question}</span>
                  <FiChevronDown
                    aria-hidden="true"
                    className={`h-5 w-5 shrink-0 text-[#3B9EFF] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <div
                  id={answerId}
                  hidden={!isOpen}
                  className="max-w-3xl pb-6 pr-8 text-sm leading-7 text-slate-400 sm:text-[15px]"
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
