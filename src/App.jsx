import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Skills", "Projects", "Experience", "Contact"];

const TERMINAL_LINES = [
  { text: "$ whoami", delay: 0 },
  { text: "deepika.arora — Cloud & DevOps Engineer", delay: 600 },
  { text: "$ cat skills.txt", delay: 1400 },
  { text: "AWS · Docker · Kubernetes · Python · Linux", delay: 2000 },
  { text: "$ cat status.txt", delay: 2800 },
  { text: "BCA Graduate · AWS DevOps Intern · Building in Public ☁", delay: 3400 },
];

const SKILLS = [
  {
    category: "Cloud & DevOps",
    icon: "☁",
    items: [
      { name: "AWS (EC2, S3, IAM, Lambda, VPC)", level: 82 },
      { name: "Docker", level: 85 },
      { name: "Kubernetes", level: 68 },
      { name: "Linux", level: 78 },
    ],
  },
  {
    category: "AWS Services",
    icon: "⚡",
    items: [
      { name: "DynamoDB & RDS", level: 75 },
      { name: "Lambda & SQS", level: 78 },
      { name: "S3 & EventBridge", level: 80 },
      { name: "Rekognition", level: 65 },
    ],
  },
  {
    category: "Programming & Scripting",
    icon: "⌨",
    items: [
      { name: "Python (Flask/Django)", level: 80 },
      { name: "C", level: 65 },
      { name: "Bash / Linux Shell", level: 72 },
    ],
  },
  {
    category: "Tools & Version Control",
    icon: "⚙",
    items: [
      { name: "Git & GitHub", level: 85 },
      { name: "Docker Compose", level: 82 },
      { name: "Nginx", level: 70 },
      { name: "VS Code", level: 90 },
    ],
  },
];

const PROJECTS = [
  {
    title: "AWS Media Processing Platform",
    tag: "Lambda · S3 · SQS · Rekognition · DynamoDB",
    status: "CLOUD",
    desc: "Built a serverless media processing pipeline using AWS Lambda, S3, SQS, EventBridge, Rekognition, and DynamoDB. Automated image processing with event-driven workflows and metadata storage for scalable asynchronous processing.",
    metrics: [
      { label: "Architecture", value: "Serverless" },
      { label: "Processing", value: "Async" },
      { label: "Storage", value: "DynamoDB" },
    ],
  },
  {
    title: "Dockerized Three-Tier Notes App",
    tag: "Django · React.js · MySQL · Docker · Nginx",
    status: "PROD",
    desc: "Full-stack Notes Application using Django, React.js, and MySQL. Containerized all three services using Docker Compose for one-command deployment with isolated networking. Implemented Nginx reverse proxy and persistent storage.",
    metrics: [
      { label: "Tiers", value: "3-Layer" },
      { label: "Deploy", value: "1-Command" },
      { label: "Proxy", value: "Nginx" },
    ],
  },
];

const EXPERIENCE = [
  {
    role: "AWS DevOps Intern",
    company: "Regex Software Services, Jaipur",
    period: "Sep 2025 – Present",
    bullets: [
      "Provisioned and managed AWS EC2 instances and IAM policies for secure application deployment.",
      "Containerized Python applications using Docker and optimized deployment workflows.",
      "Worked in Agile development environment using Git and GitHub for version control.",
    ],
  },
];

const EDUCATION = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institute: "S.S.G. Pareek P.G. College, Jaipur (Raj.)",
    period: "2022 – 2025",
    score: "CGPA/PERCENTAGE: 72.6%",
    highlights: ["Cloud & DevOps Specialization", "Python & AWS Coursework", "Technical & Cultural Event Organizer"],
  },
];

function TerminalHero() {
  const [visibleLines, setVisibleLines] = useState([]);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    TERMINAL_LINES.forEach(({ text, delay }) => {
      setTimeout(() => setVisibleLines((prev) => [...prev, text]), delay);
    });
  }, []);

  useEffect(() => {
    const id = setInterval(() => setShowCursor((c) => !c), 530);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={styles.terminalBox}>
      <div style={styles.terminalHeader}>
        <span style={{ ...styles.dot, background: "#FF5F57" }} />
        <span style={{ ...styles.dot, background: "#FEBC2E" }} />
        <span style={{ ...styles.dot, background: "#28C840" }} />
        <span style={styles.terminalTitle}>bash — deepika@aws-devops</span>
      </div>
      <div style={styles.terminalBody}>
        {visibleLines.map((line, i) => (
          <div key={i} style={{ ...styles.terminalLine, color: line.startsWith("$") ? "#00D9FF" : "#C8D6E5" }}>
            {line}
          </div>
        ))}
        <span style={{ color: "#00D9FF" }}>{showCursor ? "█" : " "}</span>
      </div>
    </div>
  );
}

function StatBar({ level }) {
  const [width, setWidth] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setTimeout(() => setWidth(level), 100); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [level]);

  return (
    <div ref={ref} style={styles.barTrack}>
      <div style={{ ...styles.barFill, width: `${width}%`, transition: "width 0.8s cubic-bezier(0.4,0,0.2,1)" }} />
    </div>
  );
}

export default function Portfolio() {
  const [activeNav, setActiveNav] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setActiveNav(id);
    setMenuOpen(false);
  };

  return (
    <div style={styles.root}>
      {/* NAV */}
      <nav style={styles.nav}>
        <div style={styles.navLogo}><span style={styles.navLogoAccent}>&gt;_</span> deepika.arora</div>
        <div style={styles.navLinks}>
          {NAV_LINKS.map((l) => (
            <button key={l} onClick={() => scrollTo(l)} style={{ ...styles.navLink, color: activeNav === l ? "#00D9FF" : "#8892A4", borderBottom: activeNav === l ? "1px solid #00D9FF" : "1px solid transparent" }}>
              {l}
            </button>
          ))}
        </div>
        <button style={styles.burger} onClick={() => setMenuOpen((o) => !o)}>{menuOpen ? "✕" : "☰"}</button>
      </nav>

      {menuOpen && (
        <div style={styles.mobileMenu}>
          {NAV_LINKS.map((l) => (
            <button key={l} onClick={() => scrollTo(l)} style={styles.mobileMenuLink}>{l}</button>
          ))}
        </div>
      )}

      {/* HERO */}
      <section id="about" style={styles.hero}>
        <div style={styles.heroGrid}>
          <div style={styles.heroLeft}>
            <div style={styles.heroEyebrow}>Cloud · DevOps · AWS · Python</div>
            <h1 style={styles.heroName}>Deepika Arora</h1>
            <p style={styles.heroTagline}>
              Passionate about Cloud & DevOps —<br />
              building scalable, production-ready solutions<br />
              on AWS, one container at a time.
            </p>
            <div style={styles.heroCerts}>
              {["AWS DevOps Intern", "BCA Graduate", "Docker · Kubernetes", "Jaipur, Rajasthan"].map((c) => (
                <span key={c} style={styles.certBadge}>{c}</span>
              ))}
            </div>
            <div style={styles.heroActions}>
              <button onClick={() => scrollTo("Projects")} style={styles.btnPrimary}>View Projects</button>
              <button onClick={() => scrollTo("Contact")} style={styles.btnGhost}>Get in Touch</button>
            </div>
          </div>
          <div style={styles.heroRight}><TerminalHero /></div>
        </div>
      </section>

      {/* STATS BAND */}
      <div style={styles.statsBand}>
        {[
          { n: "3+", l: "Years of Study" },
          { n: "2", l: "Major Projects" },
          { n: "10+", l: "AWS Services Used" },
          { n: "BCA", l: "Computer Applications" },
        ].map((s) => (
          <div key={s.l} style={styles.statItem}>
            <div style={styles.statNum}>{s.n}</div>
            <div style={styles.statLabel}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* SKILLS */}
      <section id="skills" style={styles.section}>
        <div style={styles.sectionInner}>
          <div style={styles.sectionHeader}>
            <span style={styles.sectionEye}>STACK</span>
            <h2 style={styles.sectionTitle}>Technical Skills</h2>
          </div>
          <div style={styles.skillsGrid}>
            {SKILLS.map((group) => (
              <div key={group.category} style={styles.skillCard}>
                <div style={styles.skillCardHeader}>
                  <span style={styles.skillIcon}>{group.icon}</span>
                  <span style={styles.skillCategory}>{group.category}</span>
                </div>
                {group.items.map((item) => (
                  <div key={item.name} style={styles.skillRow}>
                    <div style={styles.skillMeta}>
                      <span style={styles.skillName}>{item.name}</span>
                      <span style={styles.skillPct}>{item.level}%</span>
                    </div>
                    <StatBar level={item.level} />
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Soft Skills */}
          <div style={styles.softSkillsWrap}>
            <div style={styles.softSkillsTitle}>Soft Skills</div>
            <div style={styles.softSkillsRow}>
              {["Communication", "Team Collaboration", "Problem-Solving", "Adaptability", "Time Management", "Logical Reasoning"].map((s) => (
                <span key={s} style={styles.softBadge}>{s}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ ...styles.section, background: "#070B14" }}>
        <div style={styles.sectionInner}>
          <div style={styles.sectionHeader}>
            <span style={styles.sectionEye}>WORK</span>
            <h2 style={styles.sectionTitle}>Projects</h2>
          </div>
          <div style={styles.projectsGrid}>
            {PROJECTS.map((p) => (
              <div key={p.title} style={styles.projectCard}>
                <div style={styles.projectTop}>
                  <div style={styles.projectTagRow}>
                    <span style={styles.projectTag}>{p.tag}</span>
                    <span style={{ ...styles.projectStatus, background: p.status === "CLOUD" ? "#0a1e2e" : "#0a1e2e", color: p.status === "CLOUD" ? "#a78bfa" : "#00D9FF", border: `1px solid ${p.status === "CLOUD" ? "#a78bfa" : "#00D9FF"}` }}>
                      ● {p.status}
                    </span>
                  </div>
                  <h3 style={styles.projectTitle}>{p.title}</h3>
                  <p style={styles.projectDesc}>{p.desc}</p>
                </div>
                <div style={styles.projectMetrics}>
                  {p.metrics.map((m) => (
                    <div key={m.label} style={styles.metricItem}>
                      <div style={styles.metricValue}>{m.value}</div>
                      <div style={styles.metricLabel}>{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" style={styles.section}>
        <div style={styles.sectionInner}>
          <div style={styles.sectionHeader}>
            <span style={styles.sectionEye}>HISTORY</span>
            <h2 style={styles.sectionTitle}>Experience & Education</h2>
          </div>

          {/* Work */}
          <div style={styles.subHeading}>Work Experience</div>
          <div style={styles.timeline}>
            {EXPERIENCE.map((exp, i) => (
              <div key={exp.company} style={styles.timelineItem}>
                <div style={styles.timelineLine}>
                  <div style={styles.timelineDot} />
                  {i < EXPERIENCE.length - 1 && <div style={styles.timelineConnector} />}
                </div>
                <div style={styles.timelineContent}>
                  <div style={styles.timelineHeader}>
                    <div>
                      <div style={styles.timelineRole}>{exp.role}</div>
                      <div style={styles.timelineCompany}>{exp.company}</div>
                    </div>
                    <span style={styles.timelinePeriod}>{exp.period}</span>
                  </div>
                  <ul style={styles.timelineBullets}>
                    {exp.bullets.map((b) => (
                      <li key={b} style={styles.timelineBullet}><span style={styles.bulletAccent}>▸</span> {b}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Education */}
          <div style={{ ...styles.subHeading, marginTop: "48px" }}>Education</div>
          <div style={styles.timeline}>
            {EDUCATION.map((edu) => (
              <div key={edu.institute} style={styles.timelineItem}>
                <div style={styles.timelineLine}>
                  <div style={{ ...styles.timelineDot, background: "#a78bfa", boxShadow: "0 0 10px rgba(167,139,250,0.5)" }} />
                </div>
                <div style={styles.timelineContent}>
                  <div style={styles.timelineHeader}>
                    <div>
                      <div style={styles.timelineRole}>{edu.degree}</div>
                      <div style={{ ...styles.timelineCompany, color: "#a78bfa" }}>{edu.institute}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <span style={styles.timelinePeriod}>{edu.period}</span>
                      <div style={{ ...styles.timelinePeriod, marginTop: "6px", background: "#1a1030", borderColor: "#a78bfa", color: "#a78bfa" }}>{edu.score}</div>
                    </div>
                  </div>
                  <div style={styles.eduHighlights}>
                    {edu.highlights.map((h) => (
                      <span key={h} style={styles.eduBadge}>{h}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Leadership */}
          <div style={{ ...styles.subHeading, marginTop: "48px" }}>Leadership & Activities</div>
          <div style={styles.leadershipCard}>
            <span style={styles.leaderIcon}>🎯</span>
            <p style={styles.leaderText}>
              Contributed to organizing college events by collaborating with faculty and student teams — handling coordination, planning, and on-ground volunteer support during various technical and cultural activities.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ ...styles.section, background: "#070B14" }}>
        <div style={{ ...styles.sectionInner, textAlign: "center" }}>
          <div style={styles.sectionHeader}>
            <span style={styles.sectionEye}>CONTACT</span>
            <h2 style={styles.sectionTitle}>Let's Connect</h2>
          </div>
          <p style={styles.contactDesc}>
            Open to Cloud & DevOps roles, internship extensions, and collaborations.<br />
            Always happy to talk AWS architecture, Docker, or anything cloud-native.
          </p>
          <div style={styles.contactLinks}>
            {[
              { label: "deepikaarora0524@gmail.com", icon: "✉", href: "mailto:deepikaarora0524@gmail.com" },
              { label: "+91-9352523356", icon: "📞", href: "tel:+919352523356" },
              { label: "LinkedIn", icon: "in", href: "https://www.linkedin.com/in/deepika-arora-01382b33a" },
              { label: "GitHub", icon: "⎔", href: "https://github.com/git-with-deepika" },
            ].map((c) => (
              <a key={c.label} href={c.href} style={styles.contactLink}>
                <span style={styles.contactIcon}>{c.icon}</span>
                {c.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer style={styles.footer}>
        <span style={{ color: "#8892A4", fontFamily: "'JetBrains Mono', monospace", fontSize: "13px" }}>
          © 2025 Deepika Arora · Cloud & DevOps Engineer · Jaipur, Rajasthan
        </span>
      </footer>
    </div>
  );
}

const styles = {
  root: { background: "#0A0E1A", color: "#F0F4FF", minHeight: "100vh", fontFamily: "'Inter', system-ui, sans-serif", overflowX: "hidden" },
  nav: { position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 40px", height: "64px", background: "rgba(10,14,26,0.92)", backdropFilter: "blur(12px)", borderBottom: "1px solid #1E2A3A" },
  navLogo: { fontFamily: "'JetBrains Mono', monospace", fontSize: "16px", fontWeight: 700, color: "#F0F4FF", letterSpacing: "-0.02em" },
  navLogoAccent: { color: "#00D9FF", marginRight: "4px" },
  navLinks: { display: "flex", gap: "4px" },
  navLink: { background: "none", border: "none", cursor: "pointer", padding: "6px 14px", fontSize: "13px", fontWeight: 500, letterSpacing: "0.04em", fontFamily: "'JetBrains Mono', monospace", transition: "color 0.2s" },
  burger: { background: "none", border: "none", color: "#F0F4FF", fontSize: "20px", cursor: "pointer" },
  mobileMenu: { position: "fixed", top: "64px", left: 0, right: 0, background: "#0D1220", borderBottom: "1px solid #1E2A3A", display: "flex", flexDirection: "column", zIndex: 99, padding: "12px 0" },
  mobileMenuLink: { background: "none", border: "none", color: "#C8D6E5", padding: "12px 40px", textAlign: "left", fontSize: "15px", cursor: "pointer", fontFamily: "'JetBrains Mono', monospace" },
  hero: { paddingTop: "120px", paddingBottom: "80px", paddingLeft: "40px", paddingRight: "40px", maxWidth: "1200px", margin: "0 auto" },
  heroGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "center" },
  heroLeft: {},
  heroEyebrow: { fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#00D9FF", marginBottom: "16px", textTransform: "uppercase" },
  heroName: { fontSize: "clamp(42px, 6vw, 72px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05, margin: "0 0 20px", background: "linear-gradient(135deg, #F0F4FF 60%, #00D9FF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
  heroTagline: { fontSize: "18px", lineHeight: 1.65, color: "#8892A4", margin: "0 0 28px", fontWeight: 400 },
  heroCerts: { display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "32px" },
  certBadge: { padding: "4px 10px", border: "1px solid #1E2A3A", borderRadius: "4px", fontSize: "11px", color: "#8892A4", fontFamily: "'JetBrains Mono', monospace", background: "#111827" },
  heroActions: { display: "flex", gap: "12px", flexWrap: "wrap" },
  btnPrimary: { padding: "12px 28px", background: "#00D9FF", color: "#0A0E1A", border: "none", borderRadius: "6px", fontSize: "14px", fontWeight: 700, cursor: "pointer", letterSpacing: "0.02em" },
  btnGhost: { padding: "12px 28px", background: "transparent", color: "#00D9FF", border: "1px solid #00D9FF", borderRadius: "6px", fontSize: "14px", fontWeight: 600, cursor: "pointer" },
  heroRight: {},
  terminalBox: { borderRadius: "10px", overflow: "hidden", border: "1px solid #1E2A3A", boxShadow: "0 24px 64px rgba(0,0,0,0.5)" },
  terminalHeader: { background: "#1E2A3A", padding: "10px 16px", display: "flex", alignItems: "center", gap: "8px" },
  dot: { width: "12px", height: "12px", borderRadius: "50%", display: "inline-block" },
  terminalTitle: { marginLeft: "8px", fontSize: "12px", color: "#8892A4", fontFamily: "'JetBrains Mono', monospace" },
  terminalBody: { background: "#0D1220", padding: "20px 24px", minHeight: "180px", fontFamily: "'JetBrains Mono', monospace", fontSize: "14px", lineHeight: 1.8 },
  terminalLine: { marginBottom: "2px" },
  statsBand: { background: "#111827", borderTop: "1px solid #1E2A3A", borderBottom: "1px solid #1E2A3A", display: "grid", gridTemplateColumns: "repeat(4, 1fr)" },
  statItem: { padding: "32px 24px", textAlign: "center", borderRight: "1px solid #1E2A3A" },
  statNum: { fontFamily: "'JetBrains Mono', monospace", fontSize: "28px", fontWeight: 700, color: "#00D9FF", marginBottom: "6px" },
  statLabel: { fontSize: "12px", color: "#8892A4", letterSpacing: "0.04em" },
  section: { background: "#0A0E1A", padding: "100px 40px" },
  sectionInner: { maxWidth: "1100px", margin: "0 auto" },
  sectionHeader: { marginBottom: "56px" },
  sectionEye: { display: "block", fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", letterSpacing: "0.18em", color: "#00D9FF", marginBottom: "10px", textTransform: "uppercase" },
  sectionTitle: { fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 700, letterSpacing: "-0.02em", margin: 0, color: "#F0F4FF" },
  skillsGrid: { display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "24px" },
  skillCard: { background: "#0D1220", border: "1px solid #1E2A3A", borderRadius: "10px", padding: "28px" },
  skillCardHeader: { display: "flex", alignItems: "center", gap: "10px", marginBottom: "24px" },
  skillIcon: { fontSize: "20px", color: "#00D9FF" },
  skillCategory: { fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", fontWeight: 600, color: "#C8D6E5", letterSpacing: "0.06em", textTransform: "uppercase" },
  skillRow: { marginBottom: "16px" },
  skillMeta: { display: "flex", justifyContent: "space-between", marginBottom: "8px" },
  skillName: { fontSize: "14px", color: "#C8D6E5" },
  skillPct: { fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "#00D9FF" },
  barTrack: { height: "4px", background: "#1E2A3A", borderRadius: "2px", overflow: "hidden" },
  barFill: { height: "100%", background: "linear-gradient(90deg, #00D9FF, #0090B3)", borderRadius: "2px", width: 0 },
  softSkillsWrap: { marginTop: "40px", background: "#0D1220", border: "1px solid #1E2A3A", borderRadius: "10px", padding: "28px" },
  softSkillsTitle: { fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", fontWeight: 600, color: "#C8D6E5", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "16px" },
  softSkillsRow: { display: "flex", flexWrap: "wrap", gap: "10px" },
  softBadge: { padding: "6px 14px", background: "#111827", border: "1px solid #1E2A3A", borderRadius: "20px", fontSize: "13px", color: "#8892A4" },
  projectsGrid: { display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "24px" },
  projectCard: { background: "#0D1220", border: "1px solid #1E2A3A", borderRadius: "10px", padding: "28px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "24px" },
  projectTop: {},
  projectTagRow: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" },
  projectTag: { fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "#8892A4", letterSpacing: "0.06em" },
  projectStatus: { fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", padding: "3px 8px", borderRadius: "4px", letterSpacing: "0.08em" },
  projectTitle: { fontSize: "17px", fontWeight: 700, margin: "0 0 12px", color: "#F0F4FF", lineHeight: 1.3 },
  projectDesc: { fontSize: "14px", color: "#8892A4", lineHeight: 1.7, margin: 0 },
  projectMetrics: { display: "flex", gap: "4px", borderTop: "1px solid #1E2A3A", paddingTop: "20px" },
  metricItem: { flex: 1, textAlign: "center", padding: "8px 4px", background: "#111827", borderRadius: "6px" },
  metricValue: { fontFamily: "'JetBrains Mono', monospace", fontSize: "15px", fontWeight: 700, color: "#00D9FF", marginBottom: "4px" },
  metricLabel: { fontSize: "10px", color: "#8892A4", letterSpacing: "0.04em" },
  subHeading: { fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#a78bfa", textTransform: "uppercase", marginBottom: "24px" },
  timeline: { maxWidth: "760px" },
  timelineItem: { display: "flex", gap: "24px", marginBottom: "0" },
  timelineLine: { display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0, width: "20px", paddingTop: "4px" },
  timelineDot: { width: "12px", height: "12px", background: "#00D9FF", borderRadius: "50%", flexShrink: 0, boxShadow: "0 0 10px rgba(0,217,255,0.5)" },
  timelineConnector: { flex: 1, width: "1px", background: "#1E2A3A", margin: "8px 0" },
  timelineContent: { paddingBottom: "40px", flex: 1 },
  timelineHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px", flexWrap: "wrap", gap: "8px" },
  timelineRole: { fontSize: "17px", fontWeight: 700, color: "#F0F4FF", marginBottom: "4px" },
  timelineCompany: { fontSize: "14px", color: "#00D9FF", fontFamily: "'JetBrains Mono', monospace" },
  timelinePeriod: { fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "#8892A4", padding: "4px 10px", border: "1px solid #1E2A3A", borderRadius: "4px", display: "inline-block" },
  timelineBullets: { listStyle: "none", margin: 0, padding: 0 },
  timelineBullet: { fontSize: "14px", color: "#8892A4", lineHeight: 1.75, marginBottom: "4px" },
  bulletAccent: { color: "#00D9FF", marginRight: "6px" },
  eduHighlights: { display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "12px" },
  eduBadge: { padding: "4px 12px", background: "#1a1030", border: "1px solid #a78bfa44", borderRadius: "4px", fontSize: "12px", color: "#a78bfa" },
  leadershipCard: { display: "flex", gap: "16px", alignItems: "flex-start", background: "#0D1220", border: "1px solid #1E2A3A", borderRadius: "10px", padding: "24px", maxWidth: "760px" },
  leaderIcon: { fontSize: "24px", flexShrink: 0 },
  leaderText: { fontSize: "15px", color: "#8892A4", lineHeight: 1.75, margin: 0 },
  contactDesc: { fontSize: "17px", color: "#8892A4", lineHeight: 1.8, maxWidth: "580px", margin: "0 auto 40px" },
  contactLinks: { display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" },
  contactLink: { display: "flex", alignItems: "center", gap: "8px", padding: "12px 20px", background: "#0D1220", border: "1px solid #1E2A3A", borderRadius: "8px", color: "#C8D6E5", textDecoration: "none", fontSize: "14px", fontFamily: "'JetBrains Mono', monospace" },
  contactIcon: { color: "#00D9FF", fontSize: "16px" },
  footer: { padding: "24px 40px", borderTop: "1px solid #1E2A3A", textAlign: "center", background: "#070B14" },
};
