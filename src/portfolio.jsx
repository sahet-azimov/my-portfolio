import { useState, useEffect, useRef } from "react";
import profilePhoto from "./assets/profile.png";

// ── Fonts injected via style tag ──────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@300;400;500&family=DM+Sans:wght@300;400;500&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg:       #0a0a0a;
      --surface:  #111111;
      --border:   #1e1e1e;
      --border2:  #2a2a2a;
      --text:     #e8e4dc;
      --muted:    #6b6560;
      --accent:   #c8b89a;
      --accent2:  #8a7a68;
      --dim:      #1a1a1a;
    }

    html { scroll-behavior: smooth; }

    body {
      background: var(--bg);
      color: var(--text);
      font-family: 'DM Sans', sans-serif;
      font-weight: 300;
      line-height: 1.7;
      -webkit-font-smoothing: antialiased;
    }

    ::selection { background: var(--accent); color: var(--bg); }

    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: var(--bg); }
    ::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 2px; }

    .serif { font-family: 'DM Serif Display', serif; }
    .mono  { font-family: 'DM Mono', monospace; }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(24px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }
    @keyframes lineGrow {
      from { transform: scaleX(0); }
      to   { transform: scaleX(1); }
    }
    @keyframes blink {
      0%, 100% { opacity: 1; }
      50%       { opacity: 0; }
    }

    .fade-up   { animation: fadeUp 0.7s ease forwards; }
    .fade-in   { animation: fadeIn 0.7s ease forwards; }

    .reveal { opacity: 0; transform: translateY(20px); transition: opacity 0.7s ease, transform 0.7s ease; }
    .reveal.visible { opacity: 1; transform: translateY(0); }

    .cursor {
      display: inline-block;
      width: 2px;
      height: 1em;
      background: var(--accent);
      margin-left: 2px;
      vertical-align: middle;
      animation: blink 1s step-end infinite;
    }

    .nav-link {
      position: relative;
      color: var(--muted);
      text-decoration: none;
      font-size: 0.75rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      transition: color 0.2s;
    }
    .nav-link::after {
      content: '';
      position: absolute;
      bottom: -2px; left: 0;
      width: 0; height: 1px;
      background: var(--accent);
      transition: width 0.25s ease;
    }
    .nav-link:hover { color: var(--accent); }
    .nav-link:hover::after { width: 100%; }

    .btn-primary {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 11px 28px;
      background: var(--accent);
      color: var(--bg);
      font-family: 'DM Mono', monospace;
      font-size: 0.72rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      text-decoration: none;
      border: none; cursor: pointer;
      transition: background 0.2s, transform 0.15s;
    }
    .btn-primary:hover { background: #d4c4a8; transform: translateY(-1px); }

    .btn-ghost {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 10px 28px;
      background: transparent;
      color: var(--text);
      font-family: 'DM Mono', monospace;
      font-size: 0.72rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      text-decoration: none;
      border: 1px solid var(--border2);
      cursor: pointer;
      transition: border-color 0.2s, color 0.2s, transform 0.15s;
    }
    .btn-ghost:hover { border-color: var(--accent); color: var(--accent); transform: translateY(-1px); }

    .section-label {
      font-family: 'DM Mono', monospace;
      font-size: 0.65rem;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--accent);
    }

    .project-card {
      background: var(--surface);
      border: 1px solid var(--border);
      transition: border-color 0.3s, transform 0.3s;
    }
    .project-card:hover { border-color: var(--border2); transform: translateY(-3px); }

    .coming-soon-card {
      background: var(--dim);
      border: 1px dashed var(--border2);
      transition: border-color 0.3s;
    }
    .coming-soon-card:hover { border-color: var(--accent2); }

    .skill-item {
      display: flex; align-items: center; gap: 12px;
      padding: 14px 18px;
      border: 1px solid var(--border);
      background: var(--surface);
      transition: border-color 0.2s, background 0.2s;
    }
    .skill-item:hover { border-color: var(--border2); background: #151515; }

    .cert-card {
      padding: 28px 32px;
      border: 1px solid var(--border);
      background: var(--surface);
      position: relative;
      overflow: hidden;
      transition: border-color 0.25s;
    }
    .cert-card::before {
      content: '';
      position: absolute;
      top: 0; left: 0;
      width: 3px; height: 100%;
      background: var(--accent);
    }
    .cert-card:hover { border-color: var(--accent2); }

    .contact-link {
      display: flex; align-items: center; gap: 12px;
      color: var(--muted);
      text-decoration: none;
      font-size: 0.85rem;
      transition: color 0.2s;
      padding: 8px 0;
      border-bottom: 1px solid var(--border);
    }
    .contact-link:hover { color: var(--accent); }
    .contact-link:last-child { border-bottom: none; }

    .divider {
      width: 40px; height: 1px;
      background: var(--accent);
      margin: 0 auto;
    }

    @media (max-width: 768px) {
      .hero-name { font-size: clamp(2.8rem, 10vw, 5rem) !important; }
      .projects-grid { grid-template-columns: 1fr !important; }
      .skills-grid  { grid-template-columns: 1fr !important; }
    }
  `}</style>
);

// ── useReveal hook ────────────────────────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// ── NAV ───────────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "20px 48px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      background: scrolled ? "rgba(10,10,10,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid var(--border)" : "none",
      transition: "all 0.3s ease",
    }}>
      <span className="mono" style={{ fontSize: "0.7rem", letterSpacing: "0.15em", color: "var(--accent)" }}>
        SA
      </span>
      <div style={{ display: "flex", gap: "36px" }}>
        {["About", "Projects", "Skills", "Contact"].map((s) => (
          <a key={s} href={`#${s.toLowerCase()}`} className="nav-link">{s}</a>
        ))}
      </div>
    </nav>
  );
}

// ── HERO ──────────────────────────────────────────────────────────────────────
function Hero() {
  const [displayed, setDisplayed] = useState("");
  const lines = ["Curious.", "Detail-oriented.", "Always building."];
  const full = lines.join("  ·  ");

  useEffect(() => {
    let i = 0;
    const delay = setTimeout(() => {
      const iv = setInterval(() => {
        setDisplayed(full.slice(0, i + 1));
        i++;
        if (i >= full.length) clearInterval(iv);
      }, 38);
      return () => clearInterval(iv);
    }, 900);
    return () => clearTimeout(delay);
  }, []);

  return (
    <section id="hero" style={{
      minHeight: "100vh",
      display: "flex", flexDirection: "column", justifyContent: "center",
      padding: "0 48px",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* background grid */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 0,
        backgroundImage: `
          linear-gradient(var(--border) 1px, transparent 1px),
          linear-gradient(90deg, var(--border) 1px, transparent 1px)
        `,
        backgroundSize: "80px 80px",
        opacity: 0.4,
        maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)",
      }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: "900px" }}>
        <div className="mono fade-in" style={{
          fontSize: "0.65rem", letterSpacing: "0.22em", color: "var(--accent)",
          marginBottom: "32px", animationDelay: "0.1s", opacity: 0,
          animationFillMode: "forwards",
        }}>
          SAHET AZIMOV — PORTFOLIO
        </div>

        <h1 className="serif hero-name fade-up" style={{
          fontSize: "clamp(4rem, 8vw, 7.5rem)",
          lineHeight: 1.02,
          letterSpacing: "-0.02em",
          color: "var(--text)",
          animationDelay: "0.25s", opacity: 0, animationFillMode: "forwards",
          marginBottom: "12px",
        }}>
          Building
          <br />
          <span style={{ color: "var(--accent)", fontStyle: "italic" }}>& learning.</span>
        </h1>

        <div className="mono fade-up" style={{
          fontSize: "0.78rem", letterSpacing: "0.06em",
          color: "var(--muted)", marginBottom: "48px",
          minHeight: "1.5em",
          animationDelay: "0.45s", opacity: 0, animationFillMode: "forwards",
        }}>
          {displayed}<span className="cursor" />
        </div>

        <p className="fade-up" style={{
          maxWidth: "480px", fontSize: "1rem", color: "var(--muted)",
          lineHeight: 1.8, marginBottom: "52px",
          fontWeight: 300,
          animationDelay: "0.6s", opacity: 0, animationFillMode: "forwards",
        }}>
          I'm developing skills in engineering tools, CAD design, and programming —
          and using them to build small, practical projects that solve real problems.
        </p>

        <div className="fade-up" style={{
          display: "flex", gap: "16px", flexWrap: "wrap",
          animationDelay: "0.75s", opacity: 0, animationFillMode: "forwards",
        }}>
          <a href="#projects" className="btn-primary">View Projects →</a>
          <a href="#contact"  className="btn-ghost">Get in Touch</a>
        </div>
      </div>

      {/* bottom scroll hint */}
      <div style={{
        position: "absolute", bottom: "36px", left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: "8px",
        opacity: 0.35,
      }}>
        <div className="mono" style={{ fontSize: "0.6rem", letterSpacing: "0.18em" }}>SCROLL</div>
        <div style={{ width: "1px", height: "40px", background: "var(--muted)" }} />
      </div>
    </section>
  );
}

// ── ABOUT ─────────────────────────────────────────────────────────────────────
function About() {
  return (
    <section id="about" style={{ padding: "120px 48px", maxWidth: "1100px", margin: "0 auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "start" }}>
        {/* left */}
        <div className="reveal">
          <div className="section-label" style={{ marginBottom: "24px" }}>About</div>
          <h2 className="serif" style={{
            fontSize: "clamp(2rem, 4vw, 3rem)", lineHeight: 1.15,
            letterSpacing: "-0.01em", marginBottom: "32px",
          }}>
            Learning by<br />
            <span style={{ color: "var(--accent)", fontStyle: "italic" }}>building</span><br />
            real things.
          </h2>
          {/* profile photo */}
          <div style={{
            width: "100%", aspectRatio: "4/3",
            background: "var(--dim)",
            border: "1px solid var(--border)",
            overflow: "hidden",
          }}>
            <img
              src={profilePhoto}
              alt="Sahet Azimov"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          </div>
        </div>

        {/* right */}
        <div className="reveal" style={{ paddingTop: "64px" }}>
          <p style={{ fontSize: "1.05rem", color: "var(--muted)", lineHeight: 1.9, marginBottom: "28px" }}>
            I'm someone who likes to understand how things work and then build something
            with that understanding. My interests sit around engineering, design, and
            writing code that does something useful.
          </p>
          <p style={{ fontSize: "1.05rem", color: "var(--muted)", lineHeight: 1.9, marginBottom: "28px" }}>
            Right now I'm focused on growing my skills in CAD, programming, and technical
            problem solving — learning the tools properly and applying them to small
            projects rather than collecting certificates.
          </p>
          <p style={{ fontSize: "1.05rem", color: "var(--muted)", lineHeight: 1.9, marginBottom: "48px" }}>
            Based in Ankara, Turkey. I care about clean, functional work, I prefer
            depth over noise, and I'd rather build a few good things than talk about many.
          </p>

          {/* stats row */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
            {[
              { label: "Focus",     value: "Engineering & Code" },
              { label: "Learning",  value: "Python · CAD · Web" },
              { label: "Location",  value: "Ankara, TR" },
              { label: "Language",  value: "Turkish B2 Certified" },
            ].map((item) => (
              <div key={item.label} style={{ borderTop: "1px solid var(--border)", paddingTop: "16px" }}>
                <div className="mono" style={{ fontSize: "0.6rem", letterSpacing: "0.15em", color: "var(--accent)", marginBottom: "6px" }}>
                  {item.label.toUpperCase()}
                </div>
                <div style={{ fontSize: "0.88rem", color: "var(--text)" }}>{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── PROJECTS ──────────────────────────────────────────────────────────────────
function Projects() {
  const realProject = {
    title: "Beam Load Analysis Tool",
    description:
      "A Python-based engineering tool for analyzing simply supported beams under various loading conditions. Accepts beam length, point loads, and distributed loads — then calculates support reactions and renders shear force and bending moment diagrams.",
    tags: ["Python", "NumPy", "Matplotlib"],
    github: "https://github.com/sahet-azimov/beam-load-analysis",
  };

  return (
    <section id="projects" style={{ padding: "120px 48px", background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div className="reveal" style={{ marginBottom: "64px", maxWidth: "560px" }}>
          <div className="section-label" style={{ marginBottom: "16px" }}>Projects</div>
          <h2 className="serif" style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", letterSpacing: "-0.01em", marginBottom: "20px" }}>
            What I've built
          </h2>
          <p style={{ fontSize: "0.95rem", color: "var(--muted)", lineHeight: 1.85 }}>
            This is the start. One real, working project — with more on the way as I keep
            learning and building.
          </p>
        </div>

        <div className="projects-grid reveal" style={{
          display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1px",
          background: "var(--border)",
        }}>
          {/* Real project */}
          <div className="project-card" style={{ padding: "36px", background: "var(--bg)" }}>
            {/* image placeholder */}
            <div style={{
              width: "100%", aspectRatio: "16/9",
              background: "var(--dim)",
              border: "1px solid var(--border)",
              marginBottom: "28px",
              display: "flex", alignItems: "center", justifyContent: "center",
              flexDirection: "column", gap: "8px",
            }}>
              {/* simple waveform icon */}
              <svg width="48" height="28" viewBox="0 0 48 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <polyline points="0,14 8,14 12,4 16,24 20,10 24,18 28,6 32,22 36,14 48,14"
                  stroke="var(--accent2)" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
              </svg>
              <span className="mono" style={{ fontSize: "0.55rem", letterSpacing: "0.15em", color: "var(--muted)" }}>
                PREVIEW — ADD SCREENSHOT
              </span>
            </div>

            <div className="mono" style={{ fontSize: "0.58rem", letterSpacing: "0.18em", color: "var(--accent)", marginBottom: "10px" }}>
              ENGINEERING TOOL
            </div>
            <h3 className="serif" style={{ fontSize: "1.3rem", marginBottom: "14px", lineHeight: 1.2 }}>
              {realProject.title}
            </h3>
            <p style={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.75, marginBottom: "24px" }}>
              {realProject.description}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "28px" }}>
              {realProject.tags.map((t) => (
                <span key={t} className="mono" style={{
                  fontSize: "0.6rem", letterSpacing: "0.1em",
                  padding: "4px 10px", border: "1px solid var(--border2)",
                  color: "var(--muted)",
                }}>{t}</span>
              ))}
            </div>
            <a href={realProject.github} target="_blank" rel="noreferrer" className="btn-ghost" style={{ fontSize: "0.65rem" }}>
              GitHub →
            </a>
          </div>

          {/* Coming soon × 2 */}
          {[1, 2].map((n) => (
            <div key={n} className="coming-soon-card" style={{ padding: "36px", background: "var(--bg)" }}>
              <div style={{
                width: "100%", aspectRatio: "16/9",
                background: "transparent",
                border: "1px dashed var(--border)",
                marginBottom: "28px",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexDirection: "column", gap: "8px",
              }}>
                <div style={{ width: "32px", height: "32px", border: "1px dashed var(--border2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ color: "var(--muted)", fontSize: "1.1rem" }}>+</span>
                </div>
              </div>

              <div className="mono" style={{
                display: "inline-flex", alignItems: "center", gap: "6px",
                fontSize: "0.58rem", letterSpacing: "0.18em", color: "var(--accent2)",
                marginBottom: "10px",
                padding: "3px 10px", border: "1px dashed var(--border2)",
              }}>
                <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: "var(--accent2)", display: "inline-block" }} />
                COMING SOON
              </div>

              <h3 className="serif" style={{ fontSize: "1.3rem", marginBottom: "14px", color: "var(--border2)", lineHeight: 1.2 }}>
                Next Project
              </h3>
              <p style={{ fontSize: "0.85rem", color: "var(--border2)", lineHeight: 1.75, marginBottom: "24px" }}>
                A new engineering or technical tool is being developed and will be published here.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {["···", "···", "···"].map((t, i) => (
                  <span key={i} className="mono" style={{
                    fontSize: "0.6rem", letterSpacing: "0.1em",
                    padding: "4px 10px", border: "1px dashed var(--border)",
                    color: "var(--border2)",
                  }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── SKILLS ────────────────────────────────────────────────────────────────────
const SKILLS = [
  {
    category: "CAD & Design",
    items: [
      { name: "SolidWorks",        note: "3D modeling & part design" },
      { name: "AutoCAD",           note: "2D drafting & layouts" },
      { name: "Technical Drawing", note: "Reading & producing drawings" },
    ],
  },
  {
    category: "Programming",
    items: [
      { name: "Python",       note: "Scripting & small tools" },
      { name: "NumPy",        note: "Numerical computation" },
      { name: "Matplotlib",   note: "Plotting & visualization" },
      { name: "Web Basics",   note: "HTML, CSS — learning" },
    ],
  },
  {
    category: "Engineering",
    items: [
      { name: "Engineering Calculations", note: "Applied problem solving" },
      { name: "Structural Analysis",      note: "Beams, loads, reactions" },
    ],
  },
];

function Skills() {
  return (
    <section id="skills" style={{ padding: "120px 48px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div className="reveal" style={{ marginBottom: "64px", maxWidth: "560px" }}>
          <div className="section-label" style={{ marginBottom: "16px" }}>Skills & Tools</div>
          <h2 className="serif" style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", letterSpacing: "-0.01em", marginBottom: "20px" }}>
            What I work with
          </h2>
          <p style={{ fontSize: "0.95rem", color: "var(--muted)", lineHeight: 1.85 }}>
            An honest snapshot of the tools I use and keep improving at. I'd rather list
            a few things I actually know than a long wall of logos.
          </p>
        </div>

        <div className="skills-grid reveal" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "40px" }}>
          {SKILLS.map((group) => (
            <div key={group.category}>
              <div className="mono" style={{
                fontSize: "0.6rem", letterSpacing: "0.18em", color: "var(--accent)",
                marginBottom: "20px", borderBottom: "1px solid var(--border)", paddingBottom: "12px",
              }}>
                {group.category.toUpperCase()}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {group.items.map((item) => (
                  <div key={item.name} className="skill-item" style={{ alignItems: "flex-start", flexDirection: "column", gap: "4px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: "var(--accent)", flexShrink: 0 }} />
                      <span style={{ fontSize: "0.88rem" }}>{item.name}</span>
                    </div>
                    <span className="mono" style={{ fontSize: "0.6rem", letterSpacing: "0.04em", color: "var(--muted)", paddingLeft: "15px" }}>
                      {item.note}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CERTIFICATES ──────────────────────────────────────────────────────────────
function Certificates() {
  return (
    <section id="certificates" style={{ padding: "120px 48px", background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div className="reveal" style={{ marginBottom: "64px" }}>
          <div className="section-label" style={{ marginBottom: "16px" }}>Credentials</div>
          <h2 className="serif" style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", letterSpacing: "-0.01em" }}>
            Certificates
          </h2>
        </div>

        <div className="reveal" style={{ maxWidth: "520px" }}>
          <div className="cert-card">
            <div className="mono" style={{ fontSize: "0.58rem", letterSpacing: "0.18em", color: "var(--accent)", marginBottom: "16px" }}>
              LANGUAGE PROFICIENCY
            </div>
            <h3 className="serif" style={{ fontSize: "1.4rem", marginBottom: "8px" }}>
              Turkish Language — B2
            </h3>
            <p style={{ fontSize: "0.85rem", color: "var(--muted)", marginBottom: "20px" }}>
              Issued by Çukurova University
            </p>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {["B2 Level", "Çukurova University", "Language Certification"].map((t) => (
                <span key={t} className="mono" style={{
                  fontSize: "0.58rem", letterSpacing: "0.08em",
                  padding: "4px 10px", border: "1px solid var(--border2)", color: "var(--muted)",
                }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── CONTACT ───────────────────────────────────────────────────────────────────
function Contact() {
  return (
    <section id="contact" style={{ padding: "120px 48px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "start" }}>
          <div className="reveal">
            <div className="section-label" style={{ marginBottom: "24px" }}>Contact</div>
            <h2 className="serif" style={{
              fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.01em", lineHeight: 1.15, marginBottom: "24px",
            }}>
              Let's<br />
              <span style={{ color: "var(--accent)", fontStyle: "italic" }}>connect.</span>
            </h2>
            <p style={{ fontSize: "0.95rem", color: "var(--muted)", lineHeight: 1.85, maxWidth: "380px" }}>
              Open to learning opportunities, technical projects, and good conversations
              about engineering and code. Feel free to reach out through any of the
              channels below.
            </p>
          </div>

          <div className="reveal" style={{ paddingTop: "8px" }}>
            <div style={{ borderTop: "1px solid var(--border)" }}>
              {[
                { label: "Email",  value: "sahetazimov@gmail.com",         href: "mailto:sahetazimov@gmail.com" },
                { label: "GitHub", value: "github.com/sahet-azimov",        href: "https://github.com/sahet-azimov" },
              ].map((c) => (
                <a key={c.label} href={c.href} target="_blank" rel="noreferrer" className="contact-link">
                  <span className="mono" style={{ fontSize: "0.6rem", letterSpacing: "0.15em", color: "var(--accent)", minWidth: "56px" }}>
                    {c.label.toUpperCase()}
                  </span>
                  <span>{c.value}</span>
                  <span style={{ marginLeft: "auto", opacity: 0.4 }}>→</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── FOOTER ────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid var(--border)",
      padding: "28px 48px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
    }}>
      <span className="mono" style={{ fontSize: "0.6rem", letterSpacing: "0.15em", color: "var(--muted)" }}>
        SAHET AZIMOV
      </span>
      <span className="mono" style={{ fontSize: "0.6rem", letterSpacing: "0.12em", color: "var(--muted)" }}>
        {new Date().getFullYear()} — ANKARA, TR
      </span>
    </footer>
  );
}

// ── APP ───────────────────────────────────────────────────────────────────────
export default function Portfolio() {
  useReveal();
  return (
    <>
      <GlobalStyles />
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
