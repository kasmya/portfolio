import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "../components/Section";
import { Mail, Phone, MapPin, GitBranch, Briefcase } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () => ({
    meta: [
      { title: "Contact — Kasmya Bhatia" },
      { name: "description", content: "Reach out for internships, collaborations and research." },
    ],
  }),
});

function Contact() {
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");

  const mailto = `mailto:kasmyakyreen@gmail.com?subject=${encodeURIComponent(
    `Hi from ${name || "your portfolio"}`
  )}&body=${encodeURIComponent(msg)}`;

  return (
    <PageShell command="./contact.sh --interactive" title="get_in_touch">
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-3">
          <a
            href="mailto:kasmyakyreen@gmail.com"
            className="flex items-center gap-3 rounded-md border border-border bg-card p-4 hover:border-primary/50 transition group"
          >
            <Mail className="h-5 w-5 text-primary" />
            <div>
              <div className="text-xs text-syntax-comment">// email</div>
              <div className="text-sm text-foreground group-hover:text-primary">
                kasmyakyreen@gmail.com
              </div>
            </div>
          </a>
          <a
            href="tel:+919312316665"
            className="flex items-center gap-3 rounded-md border border-border bg-card p-4 hover:border-accent/50 transition group"
          >
            <Phone className="h-5 w-5 text-accent" />
            <div>
              <div className="text-xs text-syntax-comment">// phone</div>
              <div className="text-sm text-foreground group-hover:text-accent">
                +91 93123 16665
              </div>
            </div>
          </a>
          <div className="flex items-center gap-3 rounded-md border border-border bg-card p-4">
            <MapPin className="h-5 w-5 text-syntax-string" />
            <div>
              <div className="text-xs text-syntax-comment">// location</div>
              <div className="text-sm text-foreground">Gurgaon, Haryana, India</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="https://github.com/kasmya"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-background/50 px-3 py-2 text-sm hover:border-primary/50 hover:text-primary transition"
            >
              <GitBranch className="h-4 w-4" /> github.com/kasmya
            </a>
            <a
              href="https://www.linkedin.com/in/kasmya/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-background/50 px-3 py-2 text-sm hover:border-accent/50 hover:text-accent transition"
            >
              <Briefcase className="h-4 w-4" /> linkedin/kasmya
            </a>
          </div>
        </div>

        <form
          className="rounded-md border border-border bg-card p-5 space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            window.location.href = mailto;
          }}
        >
          <div className="text-xs text-syntax-comment">// compose_message()</div>
          <label className="block text-xs text-muted-foreground">
            <span className="text-syntax-keyword">const</span>{" "}
            <span className="text-syntax-fn">name</span> ={" "}
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder='"Your name"'
              className="mt-1 w-full bg-background border border-border rounded px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
            />
          </label>
          <label className="block text-xs text-muted-foreground">
            <span className="text-syntax-keyword">const</span>{" "}
            <span className="text-syntax-fn">message</span> ={" "}
            <textarea
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              rows={5}
              placeholder='"Hey Kasmya, …"'
              className="mt-1 w-full bg-background border border-border rounded px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition"
          >
            ./send()
          </button>
          <p className="text-[10px] text-syntax-comment text-center">
            // opens your mail client
          </p>
        </form>
      </div>
    </PageShell>
  );
}
