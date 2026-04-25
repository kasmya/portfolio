import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "../components/Section";

export const Route = createFileRoute("/experience")({
  component: Experience,
  head: () => ({
    meta: [
      { title: "Experience — Kasmya Bhatia" },
      {
        name: "description",
        content:
          "Internships and leadership across AI engineering, cloud, web development, open source and cybersecurity.",
      },
    ],
  }),
});

const ROLES = [
  {
    role: "AI Engineer Intern",
    org: "CYBERSEC",
    period: "Jan 2026 – Present",
    location: "Remote",
    bullets: [
      "Building ML-integrated security analytics with anomaly detection models and end-to-end preprocessing pipelines.",
      "Engineering feature workflows, model evaluation/tuning, and supporting production deployment of ML components.",
      "Authoring technical docs covering model design, performance metrics and findings.",
    ],
    tags: ["Python", "Scikit-learn", "Anomaly Detection", "MLOps"],
  },
  {
    role: "Event Management Lead",
    org: "AWS Cloud Club · Manipal University Jaipur",
    period: "Feb 2026 – Present",
    location: "Jaipur, IN · On-site",
    bullets: [
      "Leading a technically driven student community focused on AWS, cloud architecture and distributed systems.",
      "Designing and delivering hands-on workshops on AWS services, deployment workflows and cloud-native development.",
      "Driving execution of technical events and contributing to the technical roadmap and structured learning tracks.",
    ],
    tags: ["AWS", "IAM", "Cloud", "Community", "Workshops"],
  },
  {
    role: "Web Developer",
    org: "Women in CyberSecurity (WiCyS) India",
    period: "Sep 2025 – Feb 2026",
    location: "Remote",
    bullets: [
      "Led an end-to-end revamp of the WiCyS website on the MERN stack following Secure SDLC and OWASP best practices.",
      "Built a full-stack, site-integrated chatbot in Python/Flask with NLP response logic; shipped REST APIs and React UI on Vercel.",
      "Collaborated with a remote team via Git, structured code reviews and weekly technical reports.",
    ],
    tags: ["MERN", "Flask", "React", "Secure SDLC", "OWASP"],
  },
  {
    role: "Cybersecurity Intern",
    org: "Cisco Networking Academy",
    period: "Jun 2025 – Jul 2025",
    location: "Remote",
    bullets: [
      "Worked on network security fundamentals — secure network design and traffic-flow analysis.",
      "Simulated enterprise networks in Cisco Packet Tracer to study packet behaviour and find misconfigurations.",
      "Hands-on exposure to vulnerability assessment, OS internals and core networking protocols.",
    ],
    tags: ["Networking", "Packet Tracer", "VAPT", "Linux"],
  },
  {
    role: "Open Source Developer & Project Admin",
    org: "GirlScript Summer of Code",
    period: "May 2025 – Jul 2025",
    location: "Remote",
    bullets: [
      "Designed an AI recommendation pipeline using computer vision for facial analysis and personalised product suggestions.",
      "Built and maintained core modules for image processing, model inference and app logic in a modular Python codebase.",
      "Owned the repo lifecycle: debugging, performance tuning, refactoring and technical documentation.",
    ],
    tags: ["Python", "Computer Vision", "OSS", "GitHub"],
  },
  {
    role: "Open Source Developer",
    org: "Social (formerly Script Foundation)",
    period: "May 2025 – Jul 2025",
    location: "Hybrid",
    bullets: [
      "Debugged issues, refactored modules and optimised performance through iterative improvements.",
      "Used Git/GitHub workflows (issues, PRs, code reviews) to ship production-ready code with the team.",
    ],
    tags: ["OSS", "Git", "Refactoring"],
  },
  {
    role: "Mentee — Microsoft Code; Without Barriers",
    org: "Microsoft (Apprenticeship)",
    period: "Apr 2025 – Jul 2025",
    location: "Remote",
    bullets: [
      "Selected for Microsoft's mentorship program focused on Azure AI, DevOps and cloud fundamentals.",
      "Hands-on with cloud-based AI workflows, deployment concepts and DevOps practices through guided sessions.",
    ],
    tags: ["Azure", "DevOps", "Cloud", "Mentorship"],
  },
  {
    role: "AI/ML Intern",
    org: "Edunet Foundation",
    period: "Apr 2025 – May 2025",
    location: "Remote",
    bullets: [
      "Completed a focused internship on applied ML — data preprocessing, model training and evaluation workflows.",
      "Built practical experience with Python ML tooling on real-world problem statements.",
    ],
    tags: ["Python", "ML", "Data Preprocessing"],
  },
  {
    role: "Global Ambassador",
    org: "WomenTech Network",
    period: "May 2023 – May 2025",
    location: "Worldwide · Remote",
    bullets: [
      "Represented WomenTech Network across global initiatives for women in technology.",
      "Supported community outreach connecting students and early-career engineers to technical resources in AI, SE and cybersecurity.",
    ],
    tags: ["Community", "Leadership", "Outreach"],
  },
];

function Experience() {
  return (
    <PageShell command="git log --author='Kasmya' --pretty=oneline" title="experience">
      <p className="text-xs text-syntax-comment mb-6">
        // active learner — i ship, break, fix, repeat. roles below are the highlights.
      </p>
      <div className="relative border-l border-border pl-6 space-y-8">
        {ROLES.map((r) => (
          <div key={r.role + r.org} className="relative">
            <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-primary ring-4 ring-background" />
            <div className="rounded-md border border-border bg-card p-5 hover:border-primary/40 transition">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                <h3 className="text-base font-semibold text-foreground">
                  <span className="text-syntax-keyword">function</span>{" "}
                  <span className="text-syntax-fn">{r.role.replace(/\s+/g, "")}</span>
                  <span className="text-muted-foreground">()</span>
                </h3>
                <span className="text-xs text-syntax-string">{r.period}</span>
              </div>
              <div className="text-xs text-accent mb-1">@ {r.org}</div>
              <div className="text-[11px] text-syntax-comment mb-3">// {r.location}</div>
              <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
                {r.bullets.map((b, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-primary mt-0.5">▸</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {r.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-border bg-background/50 px-2 py-0.5 text-[11px] text-syntax-fn"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
