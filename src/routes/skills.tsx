import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "../components/Section";

export const Route = createFileRoute("/skills")({
  component: Skills,
  head: () => ({
    meta: [
      { title: "Skills & Certifications — Kasmya Bhatia" },
      { name: "description", content: "Languages, AI/ML, web frameworks, cybersecurity tools and certifications." },
    ],
  }),
});

const GROUPS = [
  {
    label: "languages",
    items: ["Python", "JavaScript", "TypeScript", "SQL", "C/C++", "Bash"],
  },
  {
    label: "software_eng",
    items: [
      "Data Structures & Algorithms",
      "OOP",
      "System Design (basics)",
      "REST APIs",
      "Git / GitHub",
      "Testing",
      "CI/CD",
      "Agile / Scrum",
    ],
  },
  {
    label: "web_fullstack",
    items: ["React", "Next.js", "Node.js", "FastAPI", "Flask", "Tailwind", "MongoDB", "MySQL"],
  },
  {
    label: "ai_ml",
    items: [
      "Scikit-learn",
      "PyTorch",
      "Pandas / NumPy",
      "Supervised / Unsupervised",
      "Anomaly Detection",
      "Feature Engineering",
      "Federated Learning",
    ],
  },
  {
    label: "cloud_devops",
    items: ["AWS", "Azure", "Vercel", "Render", "Linux", "Docker (basics)"],
  },
  {
    label: "cybersecurity",
    items: ["YARA Rules", "API Security", "Threat Modelling", "Network Traffic Analysis", "IDS/IPS", "Scapy", "PyShark"],
  },
];

// a curated few — full list of 40+ on linkedin
const CERTS = [
  { name: "Google Cybersecurity Professional Certificate", issuer: "Google", year: "2026" },
  { name: "Google IT Support Professional Certificate", issuer: "Google", year: "2026" },
  { name: "Machine Learning with Python", issuer: "IBM", year: "2026" },
  { name: "Introduction to Machine Learning", issuer: "NPTEL", year: "2025" },
  { name: "Junior Cybersecurity Analyst Career Path", issuer: "Cisco Networking Academy", year: "2025" },
  { name: "Ethical Hacker", issuer: "Cisco Networking Academy", year: "2025" },
  { name: "CCNA: Switching, Routing & Wireless Connections", issuer: "Cisco Networking Academy", year: "2025" },
  { name: "AWS AI & ML Scholars — 2026 Challenge Completion", issuer: "Udacity / AWS", year: "2026" },
  { name: "Real-Time Cyber Threat Detection & Mitigation", issuer: "NYU Tandon", year: "2025" },
  { name: "Advent of Cyber 2025", issuer: "TryHackMe", year: "2025" },
];

function Skills() {
  return (
    <PageShell command="cat skills.yml" title="skills_matrix">
      <div className="flex flex-wrap justify-center gap-4">
        {GROUPS.map((g) => (
          <div
            key={g.label}
            className="flex-1 min-w-[260px] max-w-[420px] rounded-md border border-border bg-card p-5"
          >
            <div className="text-xs text-syntax-comment mb-3">
              <span className="text-syntax-keyword">{g.label}</span>
              <span className="text-muted-foreground">:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {g.items.map((it) => (
                <span
                  key={it}
                  className="rounded border border-border bg-background/50 px-2.5 py-1 text-xs text-foreground hover:border-primary/50 hover:text-primary transition"
                >
                  {it}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <div className="flex items-end justify-between mb-3">
          <div className="text-xs text-syntax-comment">
            <span className="text-syntax-keyword">const</span>{" "}
            <span className="text-syntax-fn">selectedCertifications</span>
            <span className="text-muted-foreground"> = [</span>
          </div>
          <a
            href="https://www.linkedin.com/in/kasmya/"
            target="_blank"
            rel="noreferrer"
            className="text-[10px] text-syntax-comment hover:text-primary transition"
          >
            // full list of 40+ on linkedin →
          </a>
        </div>
        <div className="grid sm:grid-cols-2 gap-2">
          {CERTS.map((c, i) => (
            <div
              key={c.name}
              className="group rounded-md border border-border bg-card px-3 py-2.5 text-sm hover:border-primary/50 transition flex items-start gap-3"
            >
              <span className="text-syntax-comment text-[10px] mt-1 w-5 shrink-0 text-right">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-primary mt-0.5">✓</span>
              <div className="min-w-0 flex-1">
                <div className="text-foreground group-hover:text-primary transition leading-snug">
                  {c.name}
                </div>
                <div className="text-[11px] text-syntax-comment mt-0.5">
                  <span className="text-syntax-string">{c.issuer}</span>
                  <span className="text-muted-foreground"> · </span>
                  <span>{c.year}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-xs text-syntax-comment mt-3">
          <span className="text-muted-foreground">];</span>
        </div>
      </div>
    </PageShell>
  );
}
