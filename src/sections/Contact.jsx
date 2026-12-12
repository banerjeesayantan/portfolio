import React, { useState, useRef, useEffect } from "react";

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Inter:wght@400;500&display=swap');

  :root {
    --bg:           #060F23;
    --card-bg:      rgba(24,119,242,0.00);
    --card-border:  rgba(59,158,255,0.12);
    --field-bg:     rgba(24,119,242,0.04);
    --field-border: rgba(59,158,255,0.18);
    --field-focus:  rgba(24,119,242,0.65);
    --field-hover:  rgba(24,119,242,0.07);
    --label:        #F0F6FF;
    --placeholder:  rgba(74,100,144,0.75);
    --text:         #F0F6FF;
    --accent:       #1877F2;
    --accent-dark:  #0D5BD1;
    --accent-glow:  rgba(24,119,242,0.22);
    --error:        rgba(252, 129, 129, 0.90);
    --error-border: rgba(252, 129, 129, 0.35);
  }

  @keyframes subtleIn {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes successIn {
    from { opacity: 0; transform: scale(0.94) translateY(8px); }
    to   { opacity: 1; transform: scale(1) translateY(0); }
  }
  @keyframes checkDraw {
    from { stroke-dashoffset: 40; }
    to   { stroke-dashoffset: 0; }
  }
  @keyframes pulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(24,119,242,0.45); }
    50%       { box-shadow: 0 0 0 10px rgba(24,119,242,0); }
  }
  @keyframes fadeSlideUp {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── Entry animations (first-visit only) ── */
  @keyframes cs-heroIn {
    from { opacity: 0; transform: translateX(-30px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes cs-cardIn {
    from { opacity: 0; transform: translateY(20px); scale: 0.97; }
    to   { opacity: 1; transform: translateY(0); scale: 1; }
  }

  .cs-hero-animate {
    animation: cs-heroIn 0.65s cubic-bezier(0.22,1,0.36,1) both;
  }
  .cs-card-animate {
    animation: cs-cardIn 0.65s 0.15s cubic-bezier(0.22,1,0.36,1) both;
  }

  .cs-page {
    position: relative;
    min-height: 100vh;
    background: var(--bg);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 5rem 1.5rem;
    font-family: 'Poppins', sans-serif;
    -webkit-font-smoothing: antialiased;
    overflow: hidden;
  }

  .cs-glow {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 560px;
    height: 560px;
    background: rgba(24,119,242,0.07);
    border-radius: 50%;
    filter: blur(140px);
    pointer-events: none;
    z-index: 0;
  }

  .cs-inner {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 1080px;
    display: flex;
    flex-direction: column;
    gap: 3rem;
    align-items: center;
  }
  @media (min-width: 1024px) {
    .cs-inner {
      flex-direction: row;
      align-items: flex-start;
      gap: 5rem;
    }
  }

  .cs-hero {
    flex: 1;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    animation: fadeSlideUp 0.65s cubic-bezier(0.22,1,0.36,1) both;
  }
  @media (min-width: 1024px) {
    .cs-hero {
      text-align: left;
      align-items: flex-start;
      padding-top: 5rem;
    }
  }

  /* GET IN TOUCH label */
  .cs-eyebrow {
    font-family: 'Inter', sans-serif;
    font-size: 11.5px;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #3B9EFF;
    margin-bottom: 1rem;
    display: block;
  }

  /* "Ready" — line 1, muted */
  .cs-title-muted-1 {
    font-family: 'Poppins', sans-serif;
    font-size: clamp(2rem, 4vw, 3.4rem);
    font-weight: 700;
    line-height: 1.15;
    color: rgba(240,246,255,0.22);
    display: block;
    margin: 0;
  }

  /* "to Work" — line 2, muted */
  .cs-title-muted-2 {
    font-family: 'Poppins', sans-serif;
    font-size: clamp(2rem, 4vw, 3.4rem);
    font-weight: 700;
    line-height: 1.15;
    color: rgba(240,246,255,0.22);
    display: block;
    margin: 0;
  }

  /* Mobile: collapse "Ready" + "to Work" onto one line */
  @media (max-width: 767px) {
    .cs-title-muted-1 {
      display: inline;
      margin-right: 0.35em;
    }
    .cs-title-muted-2 {
      display: inline;
    }
    /* wrapper forces the combined inline text onto its own block line */
    .cs-title-muted-wrap {
      display: block;
      margin-bottom: 0;
    }
  }
  @media (min-width: 768px) {
    .cs-title-muted-wrap {
      display: contents;
    }
  }

  /* "Together?" — line 3, full white, slightly larger on desktop */
  .cs-title-accent {
    font-family: 'Poppins', sans-serif;
    font-size: clamp(2.2rem, 4.5vw, 4rem);
    font-weight: 700;
    line-height: 1.15;
    color: #F0F6FF;
    display: block;
    margin: 0 0 1.1rem;
  }

  /* Paragraph — same muted gray as "Ready to Work" */
  .cs-hero-sub {
    font-family: 'Inter', sans-serif;
    font-size: 13.5px;
    font-weight: 400;
    line-height: 1.7;
    color: rgba(120,152,200,0.70);
    max-width: 320px;
    margin: 0 auto;
    text-align: center;
  }
  @media (min-width: 1024px) {
    .cs-hero-sub { margin: 0; text-align: left; }
  }

  /* ── Card ── */
  .cs-card {
    width: 100%;
    max-width: 520px;
    background: rgba(11,22,40,0.72);
    border: 1px solid rgba(59,158,255,0.10);
    border-radius: 16px;
    padding: 2rem;
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    animation: subtleIn 0.65s 0.1s cubic-bezier(0.22,1,0.36,1) both;
  }

  .cs-fields { display: flex; flex-direction: column; gap: 20px; }
  .cs-field  { display: flex; flex-direction: column; gap: 8px; }

  .cs-label {
    font-family: 'Inter', sans-serif;
    font-size: 13.5px;
    font-weight: 400;
    color: var(--label);
  }

  .cs-input,
  .cs-select,
  .cs-textarea {
    width: 100%;
    background: var(--field-bg);
    border: 1px solid var(--field-border);
    border-radius: 10px;
    padding: 13px 16px;
    font-size: 13.5px;
    font-family: 'Inter', sans-serif;
    font-weight: 400;
    color: var(--placeholder);
    outline: none;
    transition: border-color 0.18s ease, background 0.18s ease, box-shadow 0.18s ease;
    box-sizing: border-box;
    -webkit-appearance: none;
  }
  .cs-input::placeholder,
  .cs-textarea::placeholder { color: var(--placeholder); }

  .cs-input:hover,
  .cs-select:hover,
  .cs-textarea:hover {
    background: var(--field-hover);
    border-color: rgba(59,158,255,0.32);
  }
  .cs-input:focus,
  .cs-select:focus,
  .cs-textarea:focus {
    background: var(--field-hover);
    border-color: var(--field-focus);
    box-shadow: 0 0 0 3px var(--accent-glow);
    color: var(--text);
  }
  .cs-input:not(:placeholder-shown) { color: var(--text); }

  .cs-invalid {
    border-color: var(--error-border) !important;
    box-shadow: 0 0 0 3px rgba(252,129,129,0.10) !important;
  }

  .cs-select {
    cursor: pointer;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='11' height='7' viewBox='0 0 11 7'%3E%3Cpath d='M1 1l4.5 4.5L10 1' stroke='rgba(74,100,144,0.60)' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 15px center;
    padding-right: 40px;
  }
  .cs-select option { background: #060F23; color: #F0F6FF; }
  .cs-select.cs-has-value { color: var(--text); }

  /* Textarea */
  .cs-textarea {
    resize: none;
    height: 52px;
    overflow: hidden;
    line-height: 1.65;
    transition:
      border-color 0.18s ease,
      background 0.18s ease,
      box-shadow 0.18s ease,
      height 0.28s cubic-bezier(0.34,1.28,0.64,1);
  }
  .cs-textarea:hover { height: 130px; overflow-y: auto; }
  .cs-textarea:focus { height: 130px; overflow-y: auto; }
  .cs-textarea::-webkit-scrollbar { width: 3px; }
  .cs-textarea::-webkit-scrollbar-thumb { background: rgba(24,119,242,0.40); border-radius: 2px; }
  .cs-textarea::-webkit-scrollbar-track { background: transparent; }

  .cs-err {
    font-size: 11px;
    color: var(--error);
    padding-left: 2px;
  }

  .cs-legal {
    font-family: 'Inter', sans-serif;
    font-size: 11.5px;
    color: rgba(74,100,144,0.70);
    line-height: 1.65;
  }
  .cs-legal a {
    color: #A8C4F0;
    text-decoration: none;
    transition: color 0.15s;
    cursor: pointer;
  }
  .cs-legal a:hover { color: #F0F6FF; }

  /* Primary button */
  .cs-btn-primary {
    width: 100%;
    margin-top: 8px;
    padding: 13px 0;
    border-radius: 8px;
    border: none;
    cursor: pointer;
    font-family: 'Inter', sans-serif;
    font-size: 14px;
    font-weight: 500;
    color: #F0F6FF;
    background: #1877F2;
    transition: background 0.25s ease, transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    letter-spacing: 0.02em;
  }
  .cs-btn-primary:hover:not(:disabled) {
    background: #0D5BD1;
    transform: translateY(-2px);
    box-shadow: 0 8px 28px rgba(24,119,242,0.35);
  }
  .cs-btn-primary:active:not(:disabled) {
    transform: translateY(0);
    box-shadow: 0 2px 8px rgba(24,119,242,0.20);
  }
  .cs-btn-primary:disabled { opacity: 0.45; cursor: not-allowed; }

  .cs-spinner {
    width: 15px; height: 15px;
    border: 2px solid rgba(255,255,255,0.3);
    border-top-color: #fff;
    border-radius: 50%;
    animation: spin 0.75s linear infinite;
    display: inline-block;
  }

  /* ── Success ── */
  .cs-success {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 1.6rem 0 1rem;
    gap: 14px;
    animation: successIn 0.5s cubic-bezier(0.22,1,0.36,1) both;
  }
  .cs-success-ring {
    width: 66px; height: 66px;
    border-radius: 50%;
    background: rgba(24,119,242,0.10);
    border: 1.5px solid rgba(24,119,242,0.32);
    display: flex; align-items: center; justify-content: center;
    animation: pulse 2.5s ease-in-out infinite;
  }
  .cs-success-ring svg {
    width: 26px; height: 26px;
    stroke: #3B9EFF;
    fill: none;
    stroke-width: 2.2;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-dasharray: 40;
    stroke-dashoffset: 0;
    animation: checkDraw 0.5s 0.15s cubic-bezier(0.22,1,0.36,1) both;
  }
  .cs-success-title {
    font-family: 'Poppins', sans-serif;
    font-size: 1.55rem;
    font-weight: 600;
    color: var(--text);
    letter-spacing: -0.02em;
  }
  .cs-success-sub {
    font-family: 'Inter', sans-serif;
    font-size: 13px;
    font-weight: 400;
    color: rgba(120,152,200,0.70);
    max-width: 270px;
    line-height: 1.65;
  }
  .cs-success-legal {
    font-family: 'Inter', sans-serif;
    font-size: 11.5px;
    color: rgba(74,100,144,0.50);
    line-height: 1.65;
    margin-top: 4px;
  }
  .cs-success-legal a {
    color: rgba(168,196,240,0.65);
    text-decoration: underline;
    text-decoration-color: rgba(24,119,242,0.25);
    text-underline-offset: 2px;
    cursor: pointer;
    transition: color 0.15s;
  }
  .cs-success-legal a:hover { color: #A8C4F0; }
`;

const INTENTS = [
  { value: "", label: "What brings you here?", disabled: true },
  { value: "hire", label: "Hiring Opportunity" },
  { value: "project", label: "Project / Contract Work" },
  { value: "collab", label: "Collaboration / Open Source" },
  { value: "other", label: "General Inquiry" },
];

const EMAILJS_SERVICE_ID  = "service_zzqytd9";
const EMAILJS_TEMPLATE_ID = "template_73vvzl7";
const EMAILJS_PUBLIC_KEY  = "0EZSHatVkITyCSuBp";

function validate({ name, email, intent, message }) {
  const errs = {};
  if (!name.trim()) errs.name = "Name is required.";
  if (!email.trim()) errs.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errs.email = "Enter a valid email address.";
  if (!intent) errs.intent = "Please select an option.";
  if (!message.trim()) errs.message = "Tell us a bit about what you need.";
  return errs;
}

const SOCIAL_ICONS = [
  {
    id: "github",
    href: "https://github.com/banerjeesayantan/",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="cs-social-icon">
        <path
          d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.77.6-3.35-1.18-3.35-1.18-.45-1.15-1.1-1.46-1.1-1.46-.9-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.93.83.09-.65.35-1.09.63-1.34-2.21-.25-4.54-1.1-4.54-4.9 0-1.08.39-1.97 1.03-2.66-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.02A9.5 9.5 0 0 1 12 6.8c.85 0 1.7.11 2.5.33 1.9-1.3 2.74-1.02 2.74-1.02.56 1.4.21 2.44.1 2.7.64.69 1.03 1.58 1.03 2.66 0 3.81-2.34 4.64-4.57 4.88.36.31.69.92.69 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"
          stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "linkedin",
    href: "https://www.linkedin.com/in/sayantan-banerjee-7748ab356/",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="cs-social-icon">
        <path
          d="M16 8a6 6 0 0 1 6 6v6h-4v-6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v6h-4v-6a6 6 0 0 1 6-6Z"
          stroke="currentColor" strokeWidth="1.5"
        />
        <path d="M2 9h4v11H2z" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="4" cy="4" r="2" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: "mail",
    href: "mailto:a.francisco.2027@gmail.com",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="cs-social-icon">
        <path
          d="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"
          stroke="currentColor" strokeWidth="1.5"
        />
        <path d="m22 8-10 6L2 8" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
];

const Legal = ({ className = "cs-legal" }) => (
  <p className={className}>
    By submitting, you agree to our <a href="#">Terms</a> and{" "}
    <a href="#">Privacy Policy.</a>
  </p>
);

const Contact = () => {
  const [fields, setFields] = useState({ name: "", email: "", intent: "", message: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  // Animate only on the very first visit in this browser session
  const isFirstVisit = useRef(!sessionStorage.getItem("contact_visited"));
  useEffect(() => { sessionStorage.setItem("contact_visited", "1"); }, []);
  const heroAnim = isFirstVisit.current ? "cs-hero cs-hero-animate" : "cs-hero";
  const cardAnim = isFirstVisit.current ? "cs-card cs-card-animate" : "cs-card";

  const set = (key) => (e) => {
    const val = e.target.value;
    setFields((f) => ({ ...f, [key]: val }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(fields);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      if (!window.emailjs) {
        await new Promise((resolve, reject) => {
          const script = document.createElement("script");
          script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
          script.onload = resolve;
          script.onerror = reject;
          document.head.appendChild(script);
        });
        window.emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
      }
      await window.emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        from_name:  fields.name,
        from_email: fields.email,
        intent:     fields.intent,
        message:    fields.message,
        to_email:   "a.francisco.2027@gmail.com",
      });
      setSent(true);
    } catch (err) {
      console.error("EmailJS error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{STYLES}</style>

      <section id="contact" className="cs-page bg-black">
        <div className="cs-glow" />

        <div className="cs-inner">
          {/* ── LEFT HERO — entry animation on first visit ── */}
          <div className={heroAnim}>
            <span className="cs-eyebrow">Get In Touch</span>

            {/*
              Mobile: wrap both spans so they render inline on one line.
              Desktop (md+): .cs-title-muted-wrap becomes `display:contents`
              so each span reverts to its own block line as before.
            */}
            <span className="cs-title-muted-wrap">
              <span className="cs-title-muted-1">Ready</span>
              <span className="cs-title-muted-2">to Work</span>
            </span>

            <span className="cs-title-accent">Together?</span>

            <p className="cs-hero-sub">
              Whether it's a job opportunity, freelance project, or collaboration, I'm open to building high-impact solutions. Let's make it happen.
            </p>

            <div
              style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem", marginTop: "1.75rem" }}
              className="lg:justify-start"
            >
              {SOCIAL_ICONS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 flex items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-md
                   hover:border-[#1877F2]/60 hover:bg-[#1877F2]/12
                   transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(24,119,242,0.28)]
                   [&:hover_svg_path]:stroke-[#3B9EFF] [&:hover_svg_circle]:stroke-[#3B9EFF]"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* ── RIGHT CARD — entry animation on first visit ── */}
          <div className={cardAnim}>
            {sent ? (
              <div className="cs-success">
                <div className="cs-success-ring">
                  <svg viewBox="0 0 24 24">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <p className="cs-success-title">Message received.</p>
                <p className="cs-success-sub">
                  I'll get back to you personally, within 2 hours.
                </p>
                <Legal className="cs-success-legal" />
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="cs-fields">
                  {/* Name */}
                  <div className="cs-field">
                    <label className="cs-label">Name</label>
                    <input
                      className={`cs-input${errors.name ? " cs-invalid" : ""}`}
                      type="text"
                      placeholder="Eden Johnson"
                      value={fields.name}
                      onChange={set("name")}
                      autoComplete="name"
                    />
                    {errors.name && <span className="cs-err">{errors.name}</span>}
                  </div>

                  {/* Email */}
                  <div className="cs-field">
                    <label className="cs-label">Email</label>
                    <input
                      className={`cs-input${errors.email ? " cs-invalid" : ""}`}
                      type="email"
                      placeholder="Eden@example.com"
                      value={fields.email}
                      onChange={set("email")}
                      autoComplete="email"
                    />
                    {errors.email && <span className="cs-err">{errors.email}</span>}
                  </div>

                  {/* Intent */}
                  <div className="cs-field">
                    <label className="cs-label">Intent</label>
                    <select
                      className={`cs-select${fields.intent ? " cs-has-value" : ""}${errors.intent ? " cs-invalid" : ""}`}
                      value={fields.intent}
                      onChange={set("intent")}
                    >
                      {INTENTS.map((o) => (
                        <option key={o.value} value={o.value} disabled={o.disabled}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                    {errors.intent && <span className="cs-err">{errors.intent}</span>}
                  </div>

                  {/* Message */}
                  <div className="cs-field">
                    <label className="cs-label">Message</label>
                    <textarea
                      className={`cs-textarea${errors.message ? " cs-invalid" : ""}`}
                      placeholder="Write your message here…"
                      value={fields.message}
                      onChange={set("message")}
                    />
                    {errors.message && <span className="cs-err">{errors.message}</span>}
                  </div>
                </div>

                <button
                  type="submit"
                  className="cs-btn-primary"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="cs-spinner" />
                      Sending…
                    </>
                  ) : (
                    "Send Message"
                  )}
                </button>

                <div style={{ marginTop: "12px" }}>
                  <Legal />
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;