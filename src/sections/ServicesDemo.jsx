import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiArrowDownRight, FiArrowUpRight, FiCode, FiCpu, FiDatabase, FiLayers, FiMenu, FiX } from "react-icons/fi";

const services = [
  {
    number: "01",
    title: "AI Agents &\nBusiness Automation",
    description: "AI agent development, chatbots, voice assistants, RAG systems, AI integrations, and intelligent workflow automation for businesses.",
    tags: ["AI agents", "RAG systems", "Voice assistants", "Workflow automation"],
    icon: FiCpu,
    visual: "agent",
    note: "From repetitive tasks to intelligent workflows."
  },
  {
    number: "02",
    title: "Web, Mobile &\nCustom Software",
    description: "Custom website development, full-stack web applications, SaaS platforms, Android and iOS apps, and tailored business software.",
    tags: ["Web applications", "SaaS platforms", "Mobile apps", "Custom software"],
    icon: FiCode,
    visual: "product",
    note: "Digital products built around real user needs."
  },
  {
    number: "03",
    title: "Backend, API &\nCloud Engineering",
    description: "Scalable backend development, database architecture, API integrations, cloud infrastructure, deployment, and application performance optimization.",
    tags: ["Backend systems", "API integrations", "Cloud infrastructure", "Performance"],
    icon: FiDatabase,
    visual: "cloud",
    note: "Reliable foundations that scale with your product."
  },
  {
    number: "04",
    title: "Custom Product\nDevelopment",
    description: "Have a unique idea or business challenge? I'll help transform your requirements into a tailored digital product, from initial concept and planning to development and launch.",
    tags: ["Product strategy", "Prototyping", "End-to-end build", "Launch"],
    icon: FiLayers,
    visual: "blueprint",
    note: "A clear path from idea to a working product."
  }
];

function Visual({ type, Icon }) {
  return (
    <div className={`service-visual visual-${type}`} aria-hidden="true">
      <div className="visual-orbit orbit-one" />
      <div className="visual-orbit orbit-two" />
      <div className="visual-grid" />
      <div className="visual-core"><Icon size={30} strokeWidth={1.4} /></div>
      <span className="visual-chip chip-a">{type === "agent" ? "THINK" : type === "product" ? "BUILD" : type === "cloud" ? "SCALE" : "IDEATE"}</span>
      <span className="visual-chip chip-b">{type === "agent" ? "ACT" : type === "product" ? "SHIP" : type === "cloud" ? "SECURE" : "LAUNCH"}</span>
      <span className="visual-line line-a" />
      <span className="visual-line line-b" />
    </div>
  );
}

export default function ServicesDemo() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    document.body.classList.add("services-demo-body");
    return () => document.body.classList.remove("services-demo-body");
  }, []);

  const reveal = reduceMotion
    ? { initial: false, whileInView: { opacity: 1, y: 0 } }
    : { initial: { opacity: 0, y: 52 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.18 }, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } };

  return (
    <main className="services-demo">
      <header className="services-nav">
        <a className="services-brand" href="/" aria-label="Back to portfolio"><span className="brand-mark">S</span><span> SAYANTAN<span className="brand-dot">.</span></span></a>
        <span className="nav-context">INDEPENDENT DEVELOPER · AI SYSTEMS</span>
        <button className="menu-trigger" onClick={() => setMenuOpen(true)} aria-label="Open navigation"><span>MENU</span><FiMenu size={19} /></button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div className="menu-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .25 }}>
            <button className="menu-close" onClick={() => setMenuOpen(false)} aria-label="Close navigation"><FiX size={25} /></button>
            <div className="menu-content">
              <span className="eyebrow">NAVIGATION</span>
              <a href="/" onClick={() => setMenuOpen(false)}>Portfolio <FiArrowUpRight /></a>
              <a href="#services-list" onClick={() => setMenuOpen(false)}>Services <FiArrowUpRight /></a>
              <a href="/#contact" onClick={() => setMenuOpen(false)}>Contact <FiArrowUpRight /></a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="services-hero">
        <div className="hero-glow" />
        <motion.div className="hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, ease: "easeOut" }}>
          <span className="eyebrow"><i /> WHAT I DO</span>
          <h1>Ideas into<br /><span>intelligent</span> products.</h1>
          <p className="hero-description">I build AI-powered solutions, custom software, and scalable digital products that help businesses innovate, automate operations, and grow.</p>
          <a className="hero-link" href="#services-list">Explore services <FiArrowDownRight /></a>
        </motion.div>
        <motion.div className="hero-art" initial={reduceMotion ? false : { opacity: 0, scale: .9, rotate: -5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, delay: .15 }}>
          <div className="art-ring ring-outer" /><div className="art-ring ring-inner" />
          <div className="art-center"><span>SB</span><small>BUILD / SCALE</small></div>
          <span className="art-node node-one">AI</span><span className="art-node node-two">API</span><span className="art-node node-three">UX</span>
          <div className="art-caption">ENGINEERING<br />THAT MOVES IDEAS FORWARD</div>
        </motion.div>
        <div className="hero-bottom"><span>01 — 04</span><span>SCROLL TO EXPLORE</span><span>EST. FOR WHAT'S NEXT</span></div>
      </section>

      <section className="services-intro" id="services-list">
        <div><span className="eyebrow">CAPABILITIES</span><h2>Built to solve.<br /><span>Designed to scale.</span></h2></div>
        <p>From a focused automation to a complete digital product, I bring the engineering and product thinking needed to move from challenge to solution.</p>
      </section>

      <section className="services-list">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <motion.article className={`service-row service-row-${index + 1}`} key={service.number} {...reveal}>
              <div className="service-meta"><span>{service.number}</span><span className="meta-rule" /><span>0{index + 1} / 04</span></div>
              <div className="service-copy">
                <div className="service-title-line"><span className="service-icon"><Icon size={19} /></span><span className="service-kicker">SERVICE / {service.number}</span></div>
                <h3>{service.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h3>
                <p>{service.description}</p>
                <div className="service-tags">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                <div className="service-bottom"><span>{service.note}</span><a href="/#contact" aria-label={`Book a conversation about ${service.title.replace("\n", " ")}`}>Have an idea? Let's build it together. <FiArrowUpRight /></a></div>
              </div>
              <Visual type={service.visual} Icon={Icon} />
            </motion.article>
          );
        })}
      </section>

      <motion.section className="services-cta" {...reveal}>
        <span className="eyebrow"><i /> YOUR NEXT MOVE</span>
        <h2>Have an idea?<br /><span>Let's make it real.</span></h2>
        <p>Tell me what you're trying to build. We'll turn the problem into a practical plan and a product that works.</p>
        <a className="cta-button" href="/#contact">Book a conversation <FiArrowUpRight /></a>
        <span className="cta-index">SAYANTAN BANERJEE · SERVICES</span>
      </motion.section>

      <footer className="services-footer"><a href="/">SAYANTAN<span>.</span></a><span>AI SYSTEMS · SOFTWARE · ENGINEERING</span><a href="/#contact">LET'S TALK ↗</a></footer>
    </main>
  );
}