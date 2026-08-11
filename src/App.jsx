import { useState, useEffect } from "react";

const SECTIONS = ["about", "projects", "skills", "contact"];

const RESUME_LINK = "https://drive.google.com/file/d/1fBWCuWSeaUaQXMIpGwQ0Gr0Vk3GY_jOX/view";

const PROJECTS = [
  {
    title: "Jobify",
    description:
      "An AI-powered job portal that connects job seekers with recruiters by streamlining resume analysis, candidate ranking, and hiring insights in one platform.",
    tags: ["React", "Node.js", "MongoDB", "TailwindCSS"],
    live: "https://github.com/ajaykathar30",
    github: "https://github.com/ajaykathar30",
  },
  {
    title: "Biomedical Research Copilot",
    description:
      "An AI assistant that brings together research on drugs, diseases, and medical findings into a single chat conversation, eliminating the hassle of searching across multiple separate sources.",
    tags: ["FastAPI", "LangGraph", "PostgreSQL", "React"],
    live: "https://github.com/ajaykathar30",
    github: "https://github.com/ajaykathar30",
  },
  {
    title: "AutoFlow",
    description:
      "Automated social media pipeline that scrapes trending news, synthesizes visual cards via Gemini, and publishes to Instagram automatically.",
    tags: ["LangGraph", "Gemini", "MongoDB", "Playwright"],
    live: null,
    github: "https://github.com/ajaykathar30",
  },
];

const SKILLS = [
  { category: "Languages", items: ["C", "C++", "Python", "JavaScript"] },
  {
    category: "Frameworks",
    items: ["React", "Node.js", "Express", "FastAPI", "LangChain", "LangGraph"],
  },
  {
    category: "Databases & Tools",
    items: ["MongoDB", "MySQL", "PostgreSQL", "Git", "Claude Code"],
  },
  {
    category: "Core CS",
    items: ["DSA", "OOP", "Operating Systems", "Networks", "DBMS"],
  },
];

const ACHIEVEMENTS = [
  "Codeforces Specialist — Rating 1484, 50+ contests",
  "LeetCode Knight — Peak 1868, 500+ problems solved",
  "CodeChef 3-Star — Rank 144 (Starter 178)"
];

const light = {
  bg: "#F5F0EB",
  navBg: "#F5F0EBE6",
  text: "#2C2C2C",
  textMuted: "#6B6560",
  textBody: "#4A4540",
  textFaint: "#A09A93",
  accent: "#7A8B6F",
  border: "#E0DAD3",
  borderLight: "#E8E2DA",
  skillBorder: "#D5CFC8",
  selection: "#7A8B6F33",
  tagBorder: "#7A8B6F44",
  linkBorder: "#7A8B6F66",
};

const dark = {
  bg: "#1A1A1A",
  navBg: "#1A1A1AE6",
  text: "#E8E2DA",
  textMuted: "#A09A93",
  textBody: "#C5BFBA",
  textFaint: "#6B6560",
  accent: "#9AAF8D",
  border: "#2E2E2E",
  borderLight: "#2A2A2A",
  skillBorder: "#3A3A3A",
  selection: "#9AAF8D33",
  tagBorder: "#9AAF8D44",
  linkBorder: "#9AAF8D66",
};

function BlinkingCursor({ color }) {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const id = setInterval(() => setVisible((v) => !v), 530);
    return () => clearInterval(id);
  }, []);
  return (
    <span
      style={{
        display: "inline-block",
        width: 2,
        height: "1em",
        background: color,
        marginLeft: 4,
        verticalAlign: "text-bottom",
        opacity: visible ? 1 : 0,
        transition: "opacity 0.08s",
      }}
    />
  );
}

function ThemeToggle({ isDark, onToggle, t }) {
  return (
    <button
      onClick={onToggle}
      aria-label="Toggle dark mode"
      style={{
        background: "none",
        border: `1px solid ${t.border}`,
        borderRadius: 4,
        padding: "5px 10px",
        fontFamily: "'Courier Prime', monospace",
        fontSize: 14,
        color: t.textMuted,
        cursor: "pointer",
        transition: "all 0.3s",
        letterSpacing: 0.5,
      }}
    >
      {isDark ? "☀ light" : "☾ dark"}
    </button>
  );
}

function Navbar({ active, isDark, onToggle, t }) {
  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 10,
        background: t.navBg,
        backdropFilter: "blur(8px)",
        borderBottom: `1px solid ${t.border}`,
        transition: "background 0.3s, border-color 0.3s",
      }}
    >
      <div
        style={{
          maxWidth: 680,
          margin: "0 auto",
          padding: "16px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          {SECTIONS.map((s) => (
            <a
              key={s}
              href={`#${s}`}
              style={{
                fontFamily: "'Courier Prime', monospace",
                fontSize: 14,
                letterSpacing: 0.5,
                transition: "color 0.2s",
                cursor: "pointer",
                color: active === s ? t.accent : t.textMuted,
                textDecoration: "none",
              }}
            >
              {s}
            </a>
          ))}
        </div>
        <ThemeToggle isDark={isDark} onToggle={onToggle} t={t} />
      </div>
    </nav>
  );
}

function Hero({ t }) {
  return (
    <section style={{ padding: "48px 0 60px", textAlign: "left" }}>
      <p
        style={{
          fontFamily: "'Courier Prime', monospace",
          fontSize: 16,
          color: t.accent,
          marginBottom: 8,
          letterSpacing: 1,
          transition: "color 0.3s",
        }}
      >
        hi, i'm
      </p>
      <h1
        style={{
          fontFamily: "'Courier Prime', monospace",
          fontSize: "clamp(36px, 6vw, 64px)",
          fontWeight: 700,
          lineHeight: 1.1,
          color: t.text,
          marginBottom: 16,
          transition: "color 0.3s",
        }}
      >
        Ajay Kathar
        <BlinkingCursor color={t.accent} />
      </h1>
      <p
        style={{
          fontFamily: "'Courier Prime', monospace",
          fontSize: 18,
          color: t.textMuted,
          fontStyle: "italic",
          maxWidth: 540,
          lineHeight: 1.5,
          transition: "color 0.3s",
        }}
      >
        building things at the intersection of full-stack dev & AI agents.
      </p>
      <p
        style={{
          fontFamily: "'Courier Prime', monospace",
          fontSize: 14,
          color: t.textFaint,
          marginTop: 12,
          letterSpacing: 0.5,
          transition: "color 0.3s",
        }}
      >
        B.Tech Information Technology · IIIT Allahabad
      </p>
      <div style={{ display: "flex", gap: 16, marginTop: 32, alignItems: "center" }}>
        <a
          href={RESUME_LINK}
          target="_blank"
          rel="noreferrer"
          style={{
            fontFamily: "'Courier Prime', monospace",
            fontSize: 14,
            color: t.accent,
            border: `1px solid ${t.accent}`,
            borderRadius: 4,
            padding: "8px 20px",
            textDecoration: "none",
            letterSpacing: 0.5,
            transition: "all 0.2s",
          }}
        >
          résumé ↗
        </a>
      </div>
      <div
        style={{
          marginTop: 40,
          width: 60,
          height: 2,
          background: t.accent,
          opacity: 0.5,
          transition: "background 0.3s",
        }}
      />
    </section>
  );
}

function About({ t }) {
  return (
    <section
      id="about"
      style={{
        padding: "72px 0",
        borderTop: `1px solid ${t.border}`,
        transition: "border-color 0.3s",
      }}
    >
      <h2
        style={{
          fontFamily: "'Courier Prime', monospace",
          fontSize: 20,
          fontWeight: 400,
          color: t.accent,
          marginBottom: 32,
          letterSpacing: 0.5,
          transition: "color 0.3s",
        }}
      >
        // about me
      </h2>
      <div style={{ maxWidth: 560 }}>
        <p
          style={{
            fontSize: 16,
            lineHeight: 1.75,
            color: t.textBody,
            marginBottom: 16,
            fontWeight: 300,
            transition: "color 0.3s",
          }}
        >
          I'm a third-year IT undergrad at IIIT Allahabad who loves building
          full-stack applications and experimenting with AI agents, RAG
          pipelines, and LLM-powered workflows. I've shipped job portals with
          candidate-ranking engines, agentic research copilots, and automated
          social media pipelines.
        </p>
        <p
          style={{
            fontSize: 16,
            lineHeight: 1.75,
            color: t.textBody,
            marginBottom: 16,
            fontWeight: 300,
            transition: "color 0.3s",
          }}
        >
        On the competitive side, I'm a Codeforces Specialist, LeetCode Knight,
        and CodeChef 3-Star with 1000+ problems solved. 
        </p>
      </div>
    </section>
  );
}

function Projects({ t }) {
  const [hovered, setHovered] = useState(null);
  return (
    <section
      id="projects"
      style={{
        padding: "72px 0",
        borderTop: `1px solid ${t.border}`,
        transition: "border-color 0.3s",
      }}
    >
      <h2
        style={{
          fontFamily: "'Courier Prime', monospace",
          fontSize: 20,
          fontWeight: 400,
          color: t.accent,
          marginBottom: 32,
          letterSpacing: 0.5,
          transition: "color 0.3s",
        }}
      >
        // projects
      </h2>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {PROJECTS.map((p, i) => (
          <div
            key={i}
            style={{
              padding: "24px 24px",
              transition: "all 0.2s ease",
              borderBottom: `1px solid ${t.borderLight}`,
              borderLeft:
                hovered === i
                  ? `3px solid ${t.accent}`
                  : "3px solid transparent",
              paddingLeft: hovered === i ? 21 : 24,
            }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 6,
                flexWrap: "wrap",
                gap: 8,
              }}
            >
              <span
                style={{
                  fontFamily: "'Courier Prime', monospace",
                  fontSize: 18,
                  fontWeight: 700,
                  color: t.text,
                  transition: "color 0.3s",
                }}
              >
                {p.title}
              </span>
              <div style={{ display: "flex", gap: 12 }}>
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      fontFamily: "'Courier Prime', monospace",
                      fontSize: 12,
                      color: t.accent,
                      border: `1px solid ${t.linkBorder}`,
                      borderRadius: 3,
                      padding: "3px 10px",
                      letterSpacing: 0.5,
                      textDecoration: "none",
                      transition: "all 0.2s",
                    }}
                  >
                    live ↗
                  </a>
                )}
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    fontFamily: "'Courier Prime', monospace",
                    fontSize: 12,
                    color: t.accent,
                    border: `1px solid ${t.linkBorder}`,
                    borderRadius: 3,
                    padding: "3px 10px",
                    letterSpacing: 0.5,
                    textDecoration: "none",
                    transition: "all 0.2s",
                  }}
                >
                  code ↗
                </a>
              </div>
            </div>
            <p
              style={{
                fontSize: 15,
                color: t.textMuted,
                lineHeight: 1.6,
                fontWeight: 300,
                marginBottom: 10,
                transition: "color 0.3s",
              }}
            >
              {p.description}
            </p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {p.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontFamily: "'Courier Prime', monospace",
                    fontSize: 12,
                    color: t.accent,
                    border: `1px solid ${t.tagBorder}`,
                    borderRadius: 3,
                    padding: "2px 10px",
                    letterSpacing: 0.5,
                    transition: "all 0.3s",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Skills({ t }) {
  return (
    <section
      id="skills"
      style={{
        padding: "72px 0",
        borderTop: `1px solid ${t.border}`,
        transition: "border-color 0.3s",
      }}
    >
      <h2
        style={{
          fontFamily: "'Courier Prime', monospace",
          fontSize: 20,
          fontWeight: 400,
          color: t.accent,
          marginBottom: 32,
          letterSpacing: 0.5,
          transition: "color 0.3s",
        }}
      >
        // skills
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: 32,
        }}
      >
        {SKILLS.map((group) => (
          <div key={group.category}>
            <h3
              style={{
                fontFamily: "'Courier Prime', monospace",
                fontSize: 14,
                fontWeight: 700,
                color: t.accent,
                marginBottom: 12,
                letterSpacing: 1,
                textTransform: "uppercase",
                transition: "color 0.3s",
              }}
            >
              {group.category}
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {group.items.map((item) => (
                <span
                  key={item}
                  style={{
                    fontSize: 15,
                    color: t.textBody,
                    fontWeight: 300,
                    paddingLeft: 12,
                    borderLeft: `1px solid ${t.skillBorder}`,
                    lineHeight: 1.6,
                    transition: "all 0.3s",
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 40 }}>
        <h3
          style={{
            fontFamily: "'Courier Prime', monospace",
            fontSize: 14,
            fontWeight: 700,
            color: t.accent,
            marginBottom: 12,
            letterSpacing: 1,
            textTransform: "uppercase",
            transition: "color 0.3s",
          }}
        >
          Achievements
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {ACHIEVEMENTS.map((a, i) => (
            <span
              key={i}
              style={{
                fontSize: 15,
                color: t.textBody,
                fontWeight: 300,
                paddingLeft: 12,
                borderLeft: `1px solid ${t.skillBorder}`,
                lineHeight: 1.6,
                transition: "all 0.3s",
              }}
            >
              {a}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact({ t }) {
  return (
    <section
      id="contact"
      style={{
        padding: "72px 0",
        borderTop: `1px solid ${t.border}`,
        transition: "border-color 0.3s",
      }}
    >
      <h2
        style={{
          fontFamily: "'Courier Prime', monospace",
          fontSize: 20,
          fontWeight: 400,
          color: t.accent,
          marginBottom: 32,
          letterSpacing: 0.5,
          transition: "color 0.3s",
        }}
      >
        // get in touch
      </h2>
      <p
        style={{
          fontSize: 16,
          lineHeight: 1.75,
          color: t.textBody,
          marginBottom: 16,
          fontWeight: 300,
          transition: "color 0.3s",
        }}
      >
        Want to collaborate on something, or just say hello? I'd love to hear
        from you.
      </p>
      <div
        style={{
          display: "flex",
          gap: 32,
          marginTop: 24,
          flexWrap: "wrap",
        }}
      >
        {[
          { label: "email", href: "mailto:ajaykathar30@gmail.com" },
          { label: "github", href: "https://github.com/ajaykathar30" },
          {
            label: "linkedin",
            href: "https://www.linkedin.com/in/ajay-kathar-5875b6323/",
          },
        ].map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            style={{
              fontFamily: "'Courier Prime', monospace",
              fontSize: 16,
              color: t.accent,
              position: "relative",
              cursor: "pointer",
              transition: "color 0.2s",
              textDecoration: "none",
            }}
          >
            {link.label}
            <span
              style={{
                position: "absolute",
                bottom: -3,
                left: 0,
                width: "100%",
                height: 1,
                background: t.tagBorder,
              }}
            />
          </a>
        ))}
      </div>
    </section>
  );
}

function Footer({ t }) {
  return (
    <footer
      style={{
        borderTop: `1px solid ${t.border}`,
        transition: "border-color 0.3s",
      }}
    >
      <div
        style={{
          maxWidth: 680,
          margin: "0 auto",
          padding: "40px 24px",
          textAlign: "center",
        }}
      >
        <span
          style={{
            fontFamily: "'Courier Prime', monospace",
            fontSize: 13,
            color: t.textFaint,
            letterSpacing: 0.5,
            transition: "color 0.3s",
          }}
        >
          built with care & a typewriter font — {new Date().getFullYear()}
        </span>
      </div>
    </footer>
  );
}

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("about");
  const [isDark, setIsDark] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const t = isDark ? dark : light;

  useEffect(() => {
    const handleScroll = () => {
      for (const s of SECTIONS) {
        const el = document.getElementById(s);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom > 120) {
            setActiveSection(s);
            break;
          }
        }
      }

      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Courier+Prime:ital,wght@0,400;0,700;1,400&family=Inter:wght@300;400;500&display=swap');
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; background: ${t.bg}; transition: background 0.3s; }
        body { background: ${t.bg}; transition: background 0.3s; }
        a { text-decoration: none; }
        ::selection { background: ${t.selection}; }
      `}</style>
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          height: 2.5,
          width: `${scrollProgress}%`,
          background: t.accent,
          zIndex: 100,
          transition: "width 0.1s linear, background 0.3s",
        }}
      />
      <div
        style={{
          fontFamily: "'Inter', sans-serif",
          color: t.text,
          background: t.bg,
          minHeight: "100vh",
          transition: "background 0.3s, color 0.3s",
        }}
      >
        <Navbar
          active={activeSection}
          isDark={isDark}
          onToggle={() => setIsDark(!isDark)}
          t={t}
        />
        <main style={{ maxWidth: 680, margin: "0 auto", padding: "0 24px" }}>
          <Hero t={t} />
          <About t={t} />
          <Projects t={t} />
          <Skills t={t} />
          <Contact t={t} />
        </main>
        <Footer t={t} />
      </div>
    </>
  );
}