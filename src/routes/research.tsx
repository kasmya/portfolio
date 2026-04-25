import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "../components/Section";
import { FileText, Sparkles } from "lucide-react";

export const Route = createFileRoute("/research")({
  component: Research,
  head: () => ({
    meta: [
      { title: "Research — Kasmya Bhatia" },
      { name: "description", content: "FedCL-NIDS: federated closed-loop NIDS with automated YARA rule voting consensus." },
    ],
  }),
});

function Research() {
  return (
    <PageShell command="open research/" title="research">
      <article className="rounded-md border border-border bg-card p-6 hover:border-primary/40 transition">
        <div className="flex items-center gap-2 text-xs text-syntax-string mb-3">
          <span className="rounded border border-syntax-string/40 bg-syntax-string/10 px-2 py-0.5">
            UNDER REVIEW
          </span>
          <span className="text-syntax-comment">// 2026</span>
        </div>
        <h2 className="text-2xl font-bold text-foreground leading-snug">
          FedCL-NIDS: Federated Closed-Loop Network Intrusion Detection with Automated YARA Rule
          Voting Consensus
        </h2>
        <p className="mt-3 text-sm text-accent">
          Kasmya Bhatia · Ashwarya Pradhan · Dr. Gautam Kumar
        </p>
        <p className="text-xs text-muted-foreground">
          Dept. of AI &amp; ML, Manipal University Jaipur
        </p>

        <div className="mt-6 grid sm:grid-cols-2 gap-4 text-sm text-muted-foreground leading-relaxed">
          <div>
            <div className="text-syntax-comment mb-1">// contribution_1</div>
            Federated learning architecture for privacy-preserving, distributed network intrusion
            detection across multiple nodes — without centralising sensitive data.
          </div>
          <div>
            <div className="text-syntax-comment mb-1">// contribution_2</div>
            Automated YARA rule voting consensus that dynamically generates and validates threat
            signatures, reducing false positives and improving detection adaptability.
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {["Federated Learning", "NIDS", "YARA", "Privacy", "Closed-Loop"].map((t) => (
            <span
              key={t}
              className="rounded border border-border bg-background/50 px-2 py-0.5 text-[11px] text-syntax-fn"
            >
              {t}
            </span>
          ))}
        </div>

        <button
          className="mt-6 inline-flex items-center gap-2 rounded-md border border-border bg-background/50 px-3 py-2 text-xs text-foreground hover:border-primary/50 hover:text-primary transition"
          disabled
        >
          <FileText className="h-3 w-3" /> preprint coming soon
        </button>
      </article>

      {/* More to come */}
      <section className="mt-8">
        <div className="text-xs text-syntax-comment mb-3">
          <span className="text-primary">$</span> tail -f research/log{" "}
          <span className="text-syntax-comment">// what's next</span>
        </div>

        <div className="rounded-md border border-primary/30 bg-card/60 p-5 flex items-start gap-3">
          <Sparkles className="h-4 w-4 text-primary shrink-0 mt-0.5" />
          <div className="text-sm text-muted-foreground">
            <span className="text-syntax-comment">// note:</span>{" "}
            <span className="text-foreground">more to come.</span> research is a long-term thread for me alongside building real-world systems. equally excited about applied engineering roles where i can ship, learn from production, and contribute to the research conversation over time. open to collaborations, internships and full-time opportunities across software, ML and security.
          </div>
        </div>
      </section>
    </PageShell>
  );
}
