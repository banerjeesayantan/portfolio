import { createContext, useContext, useId, useState } from "react";
import { FiChevronDown } from "react-icons/fi";

const AccordionContext = createContext(null);
const AccordionItemContext = createContext(null);

export function Accordion({
  type = "single",
  collapsible = false,
  value,
  defaultValue = "",
  onValueChange,
  className = "",
  children,
}) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = value !== undefined ? value : internalValue;

  const setValue = (nextValue) => {
    if (value === undefined) setInternalValue(nextValue);
    onValueChange?.(nextValue);
  };

  if (type !== "single") {
    throw new Error("This Accordion primitive currently supports type=\"single\" only.");
  }

  return (
    <AccordionContext.Provider
      value={{ value: currentValue, setValue, collapsible }}
    >
      <div className={className}>{children}</div>
    </AccordionContext.Provider>
  );
}

export function AccordionItem({ value, className = "", children }) {
  const accordion = useContext(AccordionContext);
  const generatedId = useId();
  const isOpen = accordion?.value === value;

  if (!accordion) {
    throw new Error("AccordionItem must be used inside Accordion.");
  }

  return (
    <AccordionItemContext.Provider
      value={{
        value,
        isOpen,
        triggerId: `accordion-trigger-${generatedId}`,
        contentId: `accordion-content-${generatedId}`,
      }}
    >
      <div
        data-state={isOpen ? "open" : "closed"}
        className={className}
      >
        {children}
      </div>
    </AccordionItemContext.Provider>
  );
}

export function AccordionTrigger({ className = "", children }) {
  const accordion = useContext(AccordionContext);
  const item = useContext(AccordionItemContext);

  if (!accordion || !item) {
    throw new Error("AccordionTrigger must be used inside AccordionItem.");
  }

  const handleClick = () => {
    if (item.isOpen && accordion.collapsible) {
      accordion.setValue("");
    } else if (!item.isOpen) {
      accordion.setValue(item.value);
    }
  };

  return (
    <button
      id={item.triggerId}
      type="button"
      aria-expanded={item.isOpen}
      aria-controls={item.contentId}
      data-state={item.isOpen ? "open" : "closed"}
      onClick={handleClick}
      className={`group flex w-full items-center justify-between gap-4 py-5 text-left text-[15px] font-medium leading-6 text-slate-100 transition-colors hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060F23] sm:py-6 sm:text-base ${className}`}
    >
      {children}
      <FiChevronDown
        aria-hidden="true"
        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:text-blue-300 ${item.isOpen ? "rotate-180 text-blue-300" : ""}`}
      />
    </button>
  );
}

export function AccordionContent({ className = "", children }) {
  const item = useContext(AccordionItemContext);

  if (!item) {
    throw new Error("AccordionContent must be used inside AccordionItem.");
  }

  return (
    <div
      id={item.contentId}
      role="region"
      aria-labelledby={item.triggerId}
      hidden={!item.isOpen}
      data-state={item.isOpen ? "open" : "closed"}
      className={`faq-answer-enter overflow-hidden pb-5 text-sm leading-7 text-slate-400 sm:pb-6 sm:text-[15px] ${className}`}
    >
      {children}
    </div>
  );
}
