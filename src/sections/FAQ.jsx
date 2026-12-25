import { useEffect, useRef, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";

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
  const [openItem, setOpenItem] = useState("");
  const [hasEntered, setHasEntered] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -5% 0px" }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="faq"
      className="faq-page-enter relative isolate overflow-hidden bg-[#060F23] px-5 py-20 sm:px-6 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-10 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-500/[0.07] blur-[120px]"
      />

      <style>{`
        @keyframes faqFadeUp { from { opacity: 0; transform: translate3d(0, 18px, 0); } to { opacity: 1; transform: translate3d(0, 0, 0); } }
        @keyframes faqAnswerIn { from { opacity: 0; transform: translate3d(0, 8px, 0); } to { opacity: 1; transform: translate3d(0, 0, 0); } }
        .faq-page-enter header { animation: faqFadeUp 650ms cubic-bezier(.2,.7,.2,1) both; }
        .faq-page-enter .faq-card-enter { animation: faqFadeUp 600ms cubic-bezier(.2,.7,.2,1) both; animation-delay: var(--faq-delay, 0ms); }
        .faq-page-enter .faq-answer-enter[data-state="open"] { animation: faqAnswerIn 260ms ease-out both; }
        @media (prefers-reduced-motion: reduce) { .faq-page-enter header, .faq-page-enter .faq-card-enter, .faq-page-enter .faq-answer-enter[data-state="open"] { animation: none !important; } }
      `}</style>
      <div className="mx-auto w-full max-w-3xl">
        <header className="mb-10 text-center sm:mb-14">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Frequently Asked Questions
          </h2>
          <div
            aria-hidden="true"
            className="mx-auto mt-5 h-1 w-14 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
          />
        </header>

        <Accordion
          type="single"
          collapsible
          value={openItem}
          onValueChange={setOpenItem}
          className="space-y-3"
        >
          {FAQS.map((item, index) => {
            const itemValue = `faq-${index + 1}`;

            return (
              <AccordionItem
                key={itemValue}
                value={itemValue}
                className="faq-card-enter rounded-xl border border-white/[0.09] bg-white/[0.025] px-4 transition-colors duration-200 hover:border-blue-400/25 hover:bg-white/[0.04] data-[state=open]:border-blue-400/35 data-[state=open]:bg-[#0B1931] sm:px-6"
                style={{ "--faq-delay": `${index * 65}ms` }}
              >
                <AccordionTrigger>
                  <span className="flex min-w-0 items-center gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/[0.04] text-xs font-semibold tabular-nums text-blue-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{item.question}</span>
                  </span>
                </AccordionTrigger>

                <AccordionContent className="faq-answer-enter pl-12 pr-2">
                  <div className="border-t border-white/[0.08] pt-4">
                    {item.answer}
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>

        <p className="mt-12 text-center text-sm leading-7 text-slate-400 sm:mt-14 sm:text-base">
          Still have a question in mind?{" "}
          <a
            href="https://portfolio-chi-five-2x4vhw5972.vercel.app/#contact"
            className="font-semibold text-blue-400 underline decoration-blue-400 underline-offset-4 transition-colors hover:text-blue-300 hover:decoration-blue-300"
          >
            Ask me directly
          </a>
        </p>
      </div>
    </section>
  );
};

export default FAQ;
