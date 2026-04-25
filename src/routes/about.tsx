import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "../components/Section";
import { GraduationCap, Award, BookOpen } from "lucide-react";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: "About — Kasmya Bhatia" },
      {
        name: "description",
        content:
          "About Kasmya Bhatia — CSE (AI & ML) student at Manipal University Jaipur, active learner across AI, cybersecurity and cloud.",
      },
    ],
  }),
});

const ASCII_DIVIDER = [
  "┌─────────────────────────────────────────────┐",
  "│  >> always_learning = True                  │",
  "│  >> shipping > perfecting                   │",
  "└─────────────────────────────────────────────┘",
].join("\n");

const TOP_CERTS = [
  {
    name: "Google Cybersecurity Professional Certificate",
    issuer: "Google",
    year: "2026",
  },
  { name: "Google IT Support Professional Certificate", issuer: "Google", year: "2026" },
  { name: "Machine Learning with Python", issuer: "IBM", year: "2026" },
  { name: "Introduction to Machine Learning", issuer: "NPTEL", year: "2025" },
  {
    name: "Junior Cybersecurity Analyst Career Path",
    issuer: "Cisco Networking Academy",
    year: "2025",
  },
  { name: "Ethical Hacker", issuer: "Cisco Networking Academy", year: "2025" },
  {
    name: "CCNA: Switching, Routing & Wireless Connections",
    issuer: "Cisco Networking Academy",
    year: "2025",
  },
  {
    name: "AWS AI & ML Scholars — 2026 Challenge Completion",
    issuer: "Udacity / AWS",
    year: "2026",
  },
  {
    name: "Real-Time Cyber Threat Detection & Mitigation",
    issuer: "NYU Tandon School of Engineering",
    year: "2025",
  },
  { name: "Advent of Cyber 2025", issuer: "TryHackMe", year: "2025" },
];

const EDUCATION = [
  {
    school: "Manipal University Jaipur",
    degree: "B.Tech, Computer Science & Engineering (AI & ML)",
    period: "Jul 2023 – Jul 2027",
    notes: [
      "Student Excellence Award",
      "Event Management Lead — AWS Cloud Club MUJ",
      "Member — IEEE Computer Society & Google Developers Group MUJ",
    ],
  },
  {
    school: "Shiv Nadar School, Gurgaon",
    degree: "High School Diploma, Science",
    period: "Mar 2015 – Mar 2023",
    notes: [
      "House Captain · Core Team — Music Club (Dhun)",
      "CBSE Board Topper (Class X, Social Science)",
      "Academic Excellence Award (Computer Science)",
    ],
  },
];

function About() {
  return (
    <PageShell command="cat about.md" title="about_me">
      <div className="grid md:grid-cols-[1fr_280px] gap-8">
        <div className="space-y-4 text-muted-foreground leading-relaxed">
          <p>
            <span className="text-syntax-comment">// hey 👋</span>
          </p>
          <p>
            i'm <span className="text-foreground font-semibold">kasmya</span>, a software
            developer who enjoys working across{" "}
            <span className="text-primary">software engineering</span>,{" "}
            <span className="text-primary">artificial intelligence / ML</span>,{" "}
            <span className="text-accent">cybersecurity</span> and cloud.
          </p>
          <p>
            i like building systems end-to-end — from data pipelines and ML models to
            backend services, REST APIs and full-stack web apps. comfortable picking up
            new stacks; most of what i know came from shipping side projects, internships,
            hackathons and (a lot of) certifications across AI, cloud and security.
          </p>
          <p>
            <span className="text-syntax-comment">// open to:</span> software engineering,
            full-stack, AI/ML, data and cybersecurity roles — internships and new-grad.
            happy to work on anything that's a real problem with real users.
          </p>

          <pre className="text-[10px] sm:text-xs text-primary glow-neon leading-tight whitespace-pre overflow-x-auto py-2">
            {ASCII_DIVIDER}
          </pre>

          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            <div className="rounded-md border border-border bg-card p-4">
              <div className="text-xs text-syntax-comment mb-2">// currently exploring</div>
              <ul className="space-y-1 text-sm text-foreground/90">
                <li>▸ ai applications in cybersecurity</li>
                <li>▸ threat detection &amp; security analytics</li>
                <li>▸ scalable backend architectures</li>
                <li>▸ distributed &amp; cloud-native systems</li>
              </ul>
            </div>
            <div className="rounded-md border border-border bg-card p-4">
              <div className="text-xs text-syntax-comment mb-2">// things i like building</div>
              <ul className="space-y-1 text-sm text-foreground/90">
                <li>▸ full-stack applications</li>
                <li>▸ machine learning pipelines</li>
                <li>▸ security-focused tools</li>
                <li>▸ developer utilities</li>
              </ul>
            </div>
          </div>

          {/* Education */}
          <section className="pt-6">
            <h2 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-3">
              <GraduationCap className="h-4 w-4 text-primary" />
              <span className="text-syntax-keyword">class</span>{" "}
              <span className="text-syntax-fn">Education</span>
              <span className="text-muted-foreground">{"{}"}</span>
            </h2>
            <div className="space-y-3">
              {EDUCATION.map((e) => (
                <div
                  key={e.school}
                  className="rounded-md border border-border bg-card p-4 hover:border-primary/40 transition"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="text-sm font-semibold text-foreground">{e.school}</div>
                    <div className="text-xs text-syntax-string">{e.period}</div>
                  </div>
                  <div className="text-xs text-accent mt-0.5">{e.degree}</div>
                  <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                    {e.notes.map((n) => (
                      <li key={n} className="flex gap-2">
                        <span className="text-primary">▸</span>
                        <span>{n}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section className="pt-6">
            <h2 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-3">
              <Award className="h-4 w-4 text-primary" />
              <span className="text-syntax-keyword">const</span>{" "}
              <span className="text-syntax-fn">selectedCertifications</span>
              <span className="text-muted-foreground"> = [</span>
            </h2>
            <p className="text-xs text-syntax-comment mb-3">
              // a curated few — full list of 40+ on{" "}
              <a
                href="https://www.linkedin.com/in/kasmya/"
                target="_blank"
                rel="noreferrer"
                className="text-accent hover:text-primary transition"
              >
                linkedin
              </a>
            </p>
            <div className="grid sm:grid-cols-2 gap-2">
              {TOP_CERTS.map((c) => (
                <div
                  key={c.name}
                  className="rounded border border-border bg-card/60 px-3 py-2 text-xs hover:border-primary/40 transition"
                >
                  <div className="text-foreground/90">{c.name}</div>
                  <div className="text-syntax-comment text-[11px] mt-0.5">
                    {c.issuer} · {c.year}
                  </div>
                </div>
              ))}
            </div>
            <div className="text-muted-foreground text-sm mt-2">{"];"}</div>
          </section>

          <section className="pt-4">
            <div className="rounded-md border border-border bg-card p-4 text-xs flex items-start gap-3">
              <BookOpen className="h-4 w-4 text-primary mt-0.5 shrink-0" />
              <p className="text-muted-foreground leading-relaxed">
                <span className="text-syntax-comment">// learning log:</span> currently
                deep-diving into LLM-driven threat detection, AWS cloud-native
                architectures and secure MLOps patterns.
              </p>
            </div>
          </section>
        </div>

        <aside className="rounded-md border border-border bg-card p-4 text-xs space-y-3 h-fit sticky top-4">
          <div>
            <div className="text-syntax-comment">// connect</div>
            <a
              href="https://www.linkedin.com/in/kasmya/"
              target="_blank"
              rel="noreferrer"
              className="block mt-1 text-accent hover:text-primary transition"
            >
              linkedin → kasmya
            </a>
            <a
              href="https://github.com/kasmya"
              target="_blank"
              rel="noreferrer"
              className="block text-accent hover:text-primary transition"
            >
              github → kasmya
            </a>
            <a
              href="mailto:kasmyakyreen@gmail.com"
              className="block text-accent hover:text-primary transition"
            >
              email → kasmyakyreen
            </a>
          </div>
          <div>
            <div className="text-syntax-comment">// based</div>
            <div className="text-foreground mt-1">Gurgaon, Haryana 🇮🇳</div>
          </div>
          <div>
            <div className="text-syntax-comment">// now</div>
            <div className="text-foreground mt-1">CSE (AI & ML), MUJ</div>
            <div className="text-muted-foreground">AI Eng Intern @ CYBERSEC</div>
            <div className="text-muted-foreground">Lead @ AWS Cloud Club MUJ</div>
          </div>
          <div>
            <div className="text-syntax-comment">// status</div>
            <div className="text-primary mt-1 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-primary pulse-dot" />
              open to opportunities
            </div>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
