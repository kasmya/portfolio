import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Card } from "../components/Section";
import { ExternalLink, GitBranch, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/projects")({
  component: Projects,
  head: () => ({
    meta: [
      { title: "Projects — Kasmya Bhatia" },
      {
        name: "description",
        content:
          "Selected projects across AI/ML, cybersecurity and full-stack — NIDS, API Security Analyser, WebAudit, WiCyS Chatbot and Vision Recommender.",
      },
    ],
  }),
});

const ASCII_PROJECTS = [
  "  ╔══════════════════════════════════════════════╗",
  "  ║   $ git log --oneline ./projects             ║",
  "  ║   ────────────────────────────────────────   ║",
  "  ║   feat: ship things, learn fast, repeat      ║",
  "  ╚══════════════════════════════════════════════╝",
].join("\n");

const PROJECTS = [
  {
    name: "NetworkIntrusionDetection",
    tagline: "End-to-end ML pipeline for live packet anomaly detection",
    body: "Live TCP/IP packet capture (Scapy / PyShark) → feature extraction → Isolation Forest anomaly scoring → YARA hybrid detection → structured security reports with risk severity levels.",
    tags: ["Python", "Scapy", "Isolation Forest", "YARA"],
    links: [{ label: "github", href: "https://github.com/kasmya", icon: GitBranch }],
  },
  {
    name: "ApiSecurityAnalyser",
    tagline: "FastAPI + ML multi-layer detection of SQLi, XSS & 0-days",
    body: "Deployed FastAPI backend with Isolation Forest (payload entropy, request length, traffic patterns) and YARA rules. Live dashboard on Render with IP rate limiting.",
    tags: ["FastAPI", "Render", "ML", "YARA"],
    links: [
      { label: "live", href: "#", icon: ExternalLink },
      { label: "github", href: "https://github.com/kasmya", icon: GitBranch },
    ],
  },
  {
    name: "WebAuditExtension",
    tagline: "Chrome/Edge extension auditing security headers & code quality",
    body: "Real-time heuristic analysis of security headers, page structure and code quality. Generates scored developer reports with prioritised remediation steps.",
    tags: ["TypeScript", "Chrome Ext", "Heuristics"],
    links: [{ label: "github", href: "https://github.com/kasmya", icon: GitBranch }],
  },
  {
    name: "WiCysChatbot",
    tagline: "ML-powered Flask chatbot with React UI",
    body: "NLP response logic + REST APIs deployed on Vercel for the WiCyS India community. Built under Secure SDLC principles with full review pipeline.",
    tags: ["Flask", "React", "Vercel", "NLP"],
    links: [{ label: "github", href: "https://github.com/kasmya", icon: GitBranch }],
  },
  {
    name: "VisionRecommender",
    tagline: "AI recommendation pipeline using computer-vision facial analysis",
    body: "Built for GirlScript Summer of Code — modular Python codebase combining OpenCV facial-feature extraction with a personalised product recommendation engine. Owned the full repo lifecycle: model inference, refactoring, optimisation and docs.",
    tags: ["Python", "OpenCV", "ML", "GSSoC"],
    links: [{ label: "github", href: "https://github.com/kasmya", icon: GitBranch }],
  },
  {
    name: "PortfolioTerminal",
    tagline: "This site — a terminal-inspired portfolio with matrix rain & ASCII",
    body: "TanStack Start + React + Tailwind. SSR routes, command palette (⌘K), boot intro, animated matrix background and a custom terminal design system. Built to be readable for non-cybersec folks too.",
    tags: ["TanStack", "React", "Tailwind", "Vite"],
    links: [{ label: "github", href: "https://github.com/kasmya", icon: GitBranch }],
  },
];

function Projects() {
  return (
    <PageShell command="ls -la ./projects" title="projects">
      <pre className="text-[10px] sm:text-xs text-primary glow-neon leading-tight whitespace-pre overflow-x-auto mb-6">
        {ASCII_PROJECTS}
      </pre>

      <p className="text-sm text-muted-foreground mb-6 max-w-2xl">
        <span className="text-syntax-comment">// a curated few.</span> i'm pretty
        active on github — full repo list, experiments and dotfiles live there.{" "}
        <a
          href="https://github.com/kasmya"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-accent hover:text-primary transition"
        >
          click to see more <ArrowRight className="h-3 w-3" />
        </a>
      </p>

      <div className="grid md:grid-cols-2 gap-4">
        {PROJECTS.map((p) => (
          <Card key={p.name} title={p.name} meta={p.tags[0]}>
            <p className="text-foreground/90">{p.tagline}</p>
            <p>{p.body}</p>
            <div className="flex flex-wrap gap-2 pt-2">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="rounded border border-border bg-background/50 px-2 py-0.5 text-[11px] text-syntax-fn"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="flex gap-3 pt-3">
              {p.links.map((l) => {
                const Icon = l.icon;
                return (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-accent hover:text-primary transition"
                  >
                    <Icon className="h-3 w-3" /> {l.label}
                  </a>
                );
              })}
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-8 rounded-md border border-primary/30 bg-card/60 p-5 text-center">
        <pre className="text-[10px] sm:text-xs text-primary glow-neon leading-tight whitespace-pre overflow-x-auto mb-3">
{`   ┌─────────────────────────────────────────┐
   │   >> more_repos = github.com/kasmya     │
   │   >> status: always_shipping            │
   └─────────────────────────────────────────┘`}
        </pre>
        <a
          href="https://github.com/kasmya"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition"
        >
          <GitBranch className="h-4 w-4" /> see all projects on github
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </PageShell>
  );
}
