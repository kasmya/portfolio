import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, GitBranch, Briefcase, Mail, Download, Sparkles, Cloud, Shield, Cpu } from "lucide-react";
import { MatrixRain } from "../components/MatrixRain";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Kasmya Bhatia — AI/ML & Cybersecurity Portfolio" },
      {
        name: "description",
        content:
          "Software developer working across AI/ML, cybersecurity, and full-stack systems. CSE (AI & ML) @ Manipal University Jaipur.",
      },
    ],
  }),
});

const ASCII_NAME = [
  " _  __    _    ____  __  __ __   __ _    ",
  "| |/ /   / \\  / ___||  \\/  |\\ \\ / // \\   ",
  "| ' /   / _ \\ \\___ \\| |\\/| | \\ V // _ \\  ",
  "| . \\  / ___ \\ ___) | |  | |  | |/ ___ \\ ",
  "|_|\\_\\/_/   \\_\\____/|_|  |_|  |_/_/   \\_\\",
].join("\n");

// status panel — shows what i'm actively doing right now
const STATUS_ROWS: Array<{ label: string; value: string; tone: "ok" | "warn" | "info" }> = [
  { label: "role", value: "AI Engineer Intern @ CYBERSEC", tone: "ok" },
  { label: "study", value: "B.Tech CSE (AI & ML), MUJ '27", tone: "info" },
  { label: "stack", value: "python · ts · react · fastapi · aws", tone: "ok" },
  { label: "focus", value: "software eng · ai/ml · security · cloud", tone: "ok" },
  { label: "loc", value: "Gurgaon, IN · remote-friendly", tone: "info" },
  { label: "inbox", value: "open to SWE / AI / security roles", tone: "warn" },
];

function Home() {
  return (
    <div className="relative scanline overflow-hidden">
      <MatrixRain />
      <div className="grid-bg absolute inset-0 opacity-30 pointer-events-none" />
      <section className="relative max-w-6xl mx-auto px-4 sm:px-8 py-10 sm:py-16">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-6 lg:gap-10 items-start">
          <div className="min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs text-syntax-comment mb-4"
            >
              <span className="text-primary">kasmya@soc</span>
              <span className="text-muted-foreground">:</span>
              <span className="text-syntax-fn">~</span>
              <span className="text-muted-foreground">$ </span>
              <span className="text-foreground">whoami</span>
            </motion.div>

            <motion.pre
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.05 }}
              aria-label="Kasmya"
              className="text-primary glow-neon text-[8px] sm:text-[11px] leading-tight whitespace-pre overflow-x-auto"
            >
              {ASCII_NAME}
            </motion.pre>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-foreground"
            >
              Hi, I'm <span className="text-primary">Kasmya Bhatia</span>
              <span className="cursor-blink" />
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="mt-4 text-base sm:text-lg text-foreground/90 max-w-xl leading-relaxed"
            >
              software engineer · <span className="text-primary">ai/ml</span> ·{" "}
              <span className="text-accent">cybersecurity</span> · cloud & full-stack
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="mt-3 text-sm text-muted-foreground max-w-xl leading-relaxed"
            >
              i build
              systems end-to-end — backend services, REST APIs, full-stack web apps and
              ML pipelines. CSE (AI & ML) @ Manipal University Jaipur, currently an AI
              Engineer Intern at CYBERSEC and Event Management Lead at the AWS Cloud
              Club, MUJ.{" "}
              <span className="text-foreground">open to SWE, AI/ML, data and security roles.</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="mt-7 flex flex-wrap gap-3"
            >
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition"
              >
                See my work
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-background/50 px-4 py-2 text-sm text-foreground hover:border-primary/50 hover:text-primary transition"
              >
                <Mail className="h-4 w-4" /> Say hi
              </Link>
              <a
                href="/Kasmya_Bhatia_Resume_Final.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-background/50 px-4 py-2 text-sm text-foreground hover:border-accent/60 hover:text-accent transition"
              >
                <Download className="h-4 w-4" /> Resume
              </a>
            </motion.div>

            <div className="mt-8 flex flex-wrap items-center gap-4 text-muted-foreground">
              <a
                href="https://github.com/kasmya"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm hover:text-primary transition"
              >
                <GitBranch className="h-4 w-4" /> github.com/kasmya
              </a>
              <a
                href="https://www.linkedin.com/in/kasmya/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm hover:text-accent transition"
              >
                <Briefcase className="h-4 w-4" /> linkedin.com/in/kasmya
              </a>
              <span className="text-xs text-syntax-comment hidden sm:inline">
                // Gurgaon, IN · open to internships
              </span>
            </div>

            <motion.pre
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              aria-hidden
              className="mt-8 text-accent/80 text-[10px] sm:text-xs leading-tight whitespace-pre select-none"
            >{`   ╱|、
  (˚ˎ 。7     < hi! i'm debugging…
   |、˜〵      keep scrolling ▾
   じしˍ,)ノ`}</motion.pre>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl">
              {[
                { k: "AI/ML", v: "intelligent systems", Icon: Cpu },
                { k: "SEC", v: "secure by design", Icon: Shield },
                { k: "WEB", v: "full-stack apps", Icon: Sparkles },
                { k: "CLOUD", v: "scalable backends", Icon: Cloud },
              ].map((s) => (
                <div
                  key={s.v}
                  className="rounded-md border border-border bg-card px-3 py-3 hover:border-primary/40 transition group"
                >
                  <div className="flex items-center gap-2">
                    <s.Icon className="h-4 w-4 text-primary group-hover:scale-110 transition" />
                    <div className="text-lg font-bold text-primary">{s.k}</div>
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1">
                    {s.v}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 min-w-0">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="rounded-md border border-primary/30 bg-card/80 backdrop-blur p-4 relative overflow-hidden"
            >
              <span className="absolute top-1 left-1 text-primary/40 text-[10px]">┌</span>
              <span className="absolute top-1 right-1 text-primary/40 text-[10px]">┐</span>
              <span className="absolute bottom-1 left-1 text-primary/40 text-[10px]">└</span>
              <span className="absolute bottom-1 right-1 text-primary/40 text-[10px]">┘</span>

              <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-syntax-comment mb-3">
                <span>~/status.json</span>
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary pulse-dot" />
                  <span className="text-primary">live</span>
                </span>
              </div>

              <div className="space-y-1.5 text-[11px] sm:text-xs font-mono">
                {STATUS_ROWS.map((r) => {
                  const dot =
                    r.tone === "ok"
                      ? "bg-primary"
                      : r.tone === "warn"
                        ? "bg-accent"
                        : "bg-muted-foreground/60";
                  return (
                    <div key={r.label} className="flex items-start gap-2">
                      <span className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${dot}`} />
                      <span className="text-syntax-fn w-12 shrink-0">{r.label}</span>
                      <span className="text-muted-foreground hidden sm:inline">::</span>
                      <span className="text-foreground/90 break-words">{r.value}</span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 pt-3 border-t border-border/60 grid grid-cols-3 gap-2 text-center">
                <div>
                  <div className="text-[10px] text-syntax-comment uppercase tracking-wider">uptime</div>
                  <div className="text-xs text-primary font-bold">2y+</div>
                </div>
                <div>
                  <div className="text-[10px] text-syntax-comment uppercase tracking-wider">repos</div>
                  <div className="text-xs text-primary font-bold">many</div>
                </div>
                <div>
                  <div className="text-[10px] text-syntax-comment uppercase tracking-wider">certs</div>
                  <div className="text-xs text-primary font-bold">40+</div>
                </div>
              </div>
            </motion.div>

            <div className="rounded-md border border-border bg-card p-4 text-xs">
              <div className="text-syntax-comment mb-2">// tech stack</div>
              <pre className="overflow-x-auto leading-relaxed text-foreground/90 text-[10px] sm:text-xs">
                <span className="text-syntax-fn">languages</span>: [python, typescript, c++, sql]{"\n"}
                <span className="text-syntax-fn">web</span>:       [react, node, fastapi, flask, mern]{"\n"}
                <span className="text-syntax-fn">ai/ml</span>:     [scikit-learn, pytorch, pandas, opencv]{"\n"}
                <span className="text-syntax-fn">cybersec</span>:  [yara, scapy, kali, packet-tracer]{"\n"}
                <span className="text-syntax-fn">cloud</span>:     [aws, azure, vercel, render]{"\n"}
                <span className="text-syntax-fn">tools</span>:     [git, jira, mongo, mysql, linux]
              </pre>
            </div>

            <div className="rounded-md border border-border bg-card p-4 text-xs">
              <div className="text-syntax-comment mb-2">// now playing</div>
              <ul className="space-y-1.5 text-foreground/90">
                <li>
                  <span className="text-primary">▸</span> AI Engineer Intern{" "}
                  <span className="text-syntax-comment">@ CYBERSEC</span>
                </li>
                <li>
                  <span className="text-primary">▸</span> Event Management Lead{" "}
                  <span className="text-syntax-comment">@ AWS Cloud Club, MUJ</span>
                </li>
                <li>
                  <span className="text-primary">▸</span> CSE (AI & ML){" "}
                  <span className="text-syntax-comment">@ Manipal University Jaipur</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
