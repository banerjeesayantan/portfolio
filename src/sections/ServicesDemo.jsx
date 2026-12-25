import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiArrowDownRight, FiArrowUpRight, FiCode, FiCpu, FiDatabase, FiLayers, FiMenu, FiX, FiZap, FiCheck, FiActivity } from "react-icons/fi";
import Logo from "../assets/Logo.png";

const services = [
  {
    number: "01",
    title: "AI Agents & Business Automation",
    description: "Move beyond basic chatbots. I build AI agents that understand your business context, work with your tools, retrieve trusted knowledge, and take useful action.",
    tags: ["AI agents", "RAG systems", "Voice assistants", "Workflow automation"],
    icon: FiCpu,
    visual: "agent",
    outcome: "Less manual work. Faster decisions. Better customer experiences."
  },
  {
    number: "02",
    title: "Web, Mobile & Custom Software",
    description: "From a high-converting website to a complete SaaS platform, I design and develop software around the way your customers and team actually work.",
    tags: ["Business websites", "Full-stack apps", "SaaS platforms", "Android & iOS"],
    icon: FiCode,
    visual: "product",
    outcome: "A product that feels clear, works smoothly, and is ready to grow."
  },
  {
    number: "03",
    title: "Backend, API & Cloud Engineering",
    description: "Build a dependable foundation for your product with secure APIs, thoughtful database design, cloud infrastructure, and performance-focused engineering.",
    tags: ["Backend systems", "API integrations", "Database design", "Cloud & deployment"],
    icon: FiDatabase,
    visual: "backend",
    outcome: "Systems that stay reliable as usage and complexity increase."
  },
  {
    number: "04",
    title: "Custom Product Development",
    description: "Have an idea that does not fit an off-the-shelf tool? I can take it from problem definition and product planning through prototyping, development, and launch.",
    tags: ["Product planning", "UX & prototyping", "End-to-end build", "Launch support"],
    icon: FiLayers,
    visual: "product-build",
    outcome: "Your idea, turned into a practical product with a clear path forward."
  }
];

function ProductVisual({ type }) {
  if (type === "agent") return (
    <div className="product-visual agent-visual" aria-hidden="true">
      <div className="visual-topbar"><span className="window-dots">● ● ●</span><span>AGENT WORKFLOW</span><span className="live-state"><i /> LIVE</span></div>
      <div className="agent-flow">
        <div className="flow-node"><FiZap /><b>Incoming request</b><small>Customer message</small></div>
        <span className="flow-connector" />
        <div className="flow-node active-node"><FiCpu /><b>AI agent</b><small>Understand · Decide</small></div>
        <span className="flow-connector" />
        <div className="flow-branches"><div className="flow-node mini-node"><FiDatabase /><b>Knowledge</b><small>Retrieve context</small></div><div className="flow-node mini-node"><FiActivity /><b>Take action</b><small>Use connected tools</small></div></div>
      </div>
      <div className="visual-foot"><span><i /> Grounded response</span><span>Human handoff ready</span></div>
    </div>
  );
  if (type === "product") return (
    <div className="product-visual product-visual-ui" aria-hidden="true">
      <div className="visual-topbar"><span className="window-dots">● ● ●</span><span>PRODUCT OVERVIEW</span><span>↗</span></div>
      <div className="mock-app">
        <div className="mock-sidebar"><b>◈</b><i /><i /><i /><i /></div>
        <div className="mock-main"><div className="mock-heading"><span /><b /><em /></div><div className="mock-stats"><i /><i /><i /></div><div className="mock-chart"><div /><div /><div /><div /><div /><div /><div /><div /></div><div className="mock-bottom"><i /><i /></div></div>
      </div>
      <div className="visual-foot"><span>Thoughtful UX</span><span>Responsive by design</span></div>
    </div>
  );
  if (type === "backend") return (
    <div className="product-visual backend-visual" aria-hidden="true">
      <div className="visual-topbar"><span className="window-dots">● ● ●</span><span>SYSTEM ARCHITECTURE</span><span>v1.0</span></div>
      <div className="architecture">
        <div className="arch-client">WEB / MOBILE CLIENT</div><div className="arch-line" /><div className="arch-api"><b>API GATEWAY</b><small>Auth · Validation · Rate limits</small></div><div className="arch-split"><div className="arch-service">APPLICATION<br />SERVICES</div><div className="arch-service">BACKGROUND<br />JOBS</div><div className="arch-service">INTEGRATIONS</div></div><div className="arch-line short" /><div className="arch-data"><span>DATABASE</span><span>CACHE</span><span>STORAGE</span></div>
      </div>
      <div className="visual-foot"><span><i /> Secure by design</span><span>Built to scale</span></div>
    </div>
  );
  return (
    <div className="product-visual roadmap-visual" aria-hidden="true">
      <div className="visual-topbar"><span className="window-dots">● ● ●</span><span>PRODUCT ROADMAP</span><span>01 — 04</span></div>
      <div className="roadmap">
        <div className="roadmap-step done"><b>01</b><span><strong>Discover</strong><small>Problem & goals</small></span><FiCheck /></div>
        <div className="roadmap-step done"><b>02</b><span><strong>Define</strong><small>Scope & experience</small></span><FiCheck /></div>
        <div className="roadmap-step current"><b>03</b><span><strong>Build</strong><small>Design & engineering</small></span><em>IN PROGRESS</em></div>
        <div className="roadmap-step"><b>04</b><span><strong>Launch</strong><small>Test & iterate</small></span></div>
      </div>
      <div className="visual-foot"><span>One clear process</span><span>From idea to launch</span></div>
    </div>
  );
}

export default function ServicesDemo() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const reveal = reduceMotion
    ? { initial: false, whileInView: { opacity: 1, y: 0 } }
    : { initial: { opacity: 0, y: 34 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.16 }, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } };

  return (
    <main className="services-demo">
      <header className="services-nav">
        <a className="services-brand" href="/" aria-label="Back to portfolio"><img src={Logo} alt="Sayantan Banerjee" /></a>
        <span className="nav-context">INDEPENDENT DEVELOPER <i /> AI & SOFTWARE</span>
        <button className="menu-trigger" onClick={() => setMenuOpen(true)} aria-label="Open navigation"><span>MENU</span><FiMenu /></button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div className="menu-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button className="menu-close" onClick={() => setMenuOpen(false)} aria-label="Close navigation"><FiX /></button>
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
        <motion.div className="hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="eyebrow"><i /> SERVICES & CAPABILITIES</span>
          <h1>Build what<br />moves your<br /><span>business forward.</span></h1>
          <p className="hero-description">I turn complex ideas and business problems into useful AI systems, thoughtful software, and dependable digital products.</p>
          <div className="hero-actions"><a className="hero-primary" href="#services-list">Explore services <FiArrowDownRight /></a><a className="hero-secondary" href="/#contact">Let's talk <FiArrowUpRight /></a></div>
          <div className="hero-proof"><span><i /> Strategy through delivery</span><span>AI · SOFTWARE · ENGINEERING</span></div>
        </motion.div>
        <motion.div className="hero-product" initial={reduceMotion ? false : { opacity: 0, x: 26 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.12 }}>
          <div className="hero-product-label"><span>HOW I WORK</span><span>01 / 03</span></div>
          <div className="hero-product-title">From a real problem<br />to a working solution.</div>
          <div className="hero-process">
            <div className="process-item"><span className="process-icon"><FiActivity /></span><span><b>Understand</b><small>Your users, goals & constraints</small></span><em>01</em></div>
            <div className="process-line" />
            <div className="process-item"><span className="process-icon"><FiLayers /></span><span><b>Design & engineer</b><small>The right system for the job</small></span><em>02</em></div>
            <div className="process-line" />
            <div className="process-item"><span className="process-icon"><FiZap /></span><span><b>Ship & improve</b><small>Launch, measure & iterate</small></span><em>03</em></div>
          </div>
          <div className="hero-product-footer"><span>BUILT AROUND YOUR BUSINESS</span><span className="hero-pulse"><i /> AVAILABLE FOR PROJECTS</span></div>
        </motion.div>
        <div className="hero-bottom"><span>01 — 04 / SERVICES</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="services-intro" id="services-list">
        <div><span className="eyebrow">WHAT I CAN HELP YOU BUILD</span><h2>Four ways to<br /><span>move forward.</span></h2></div>
        <p>Choose a focused service or bring me a bigger challenge. Each engagement starts with understanding what you need, then building the simplest solution that delivers real value.</p>
      </section>

      <section className="services-list">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <motion.article className="service-row" key={service.number} {...reveal}>
              <div className="service-meta"><span>{service.number}</span><span className="meta-rule" /><span>0{index + 1} / 04</span></div>
              <div className="service-copy">
                <div className="service-title-line"><span className="service-icon"><Icon /></span><span className="service-kicker">SERVICE / {service.number}</span></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="service-tags">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                <div className="service-outcome"><span className="outcome-mark"><FiCheck /></span><span>{service.outcome}</span></div>
                <a className="service-link" href="/#contact">Discuss a project <FiArrowUpRight /></a>
              </div>
              <ProductVisual type={service.visual} />
            </motion.article>
          );
        })}
      </section>

      <motion.section className="services-cta" {...reveal}>
        <span className="eyebrow"><i /> HAVE A PROJECT IN MIND?</span>
        <h2>Let's turn the<br /><span>idea into impact.</span></h2>
        <p>Tell me what you're trying to solve or build. We'll map out the right approach and take it from there.</p>
        <a className="cta-button" href="/#contact">Book a conversation <FiArrowUpRight /></a>
        <span className="cta-index">SAYANTAN BANERJEE <i /> SERVICES</span>
      </motion.section>

      <footer className="services-footer"><a href="/">SAYANTAN<span>.</span></a><span>AI SYSTEMS · SOFTWARE · ENGINEERING</span><a href="/#contact">LET'S TALK ↗</a></footer>
    </main>
  );
}
