import { Link, Outlet, useLocation, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Terminal,
  User,
  Briefcase,
  FolderGit2,
  FileSearch,
  Cpu,
  Mail,
  Command as CommandIcon,
  Wifi,
  GitBranch,
  ShieldCheck,
  Sparkles,
  Info,
  X,
  Menu,
} from "lucide-react";
import { CommandPalette } from "./CommandPalette";
import { BootGate } from "./BootIntro";
import { MatrixRain } from "./MatrixRain";

const NAV = [
  { to: "/", label: "_home.tsx", icon: Terminal },
  { to: "/about", label: "_about.md", icon: User },
  { to: "/experience", label: "_experience.json", icon: Briefcase },
  { to: "/projects", label: "_projects.ts", icon: FolderGit2 },
  { to: "/research", label: "_research.tex", icon: FileSearch },
  { to: "/skills", label: "_skills.yml", icon: Cpu },
  { to: "/beyond", label: "_beyond.txt", icon: Sparkles },
  { to: "/contact", label: "_contact.sh", icon: Mail },
] as const;

export function TerminalLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [time, setTime] = useState("");

  // close mobile nav on route change
  useEffect(() => {
    setMobileNavOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setTime(
        d.toLocaleTimeString("en-GB", { hour12: false }) +
          " IST"
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const active = NAV.find((n) => n.to === location.pathname) ?? NAV[0];

  return (
    <BootGate>
    <div className="min-h-screen flex flex-col bg-terminal text-foreground">
      {/* Top window bar */}
      <header className="flex items-center justify-between border-b border-border bg-card px-3 sm:px-4 py-2 text-xs gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            onClick={() => setMobileNavOpen(true)}
            className="md:hidden flex items-center justify-center rounded border border-border bg-background/50 p-1 text-muted-foreground hover:text-primary hover:border-primary/50 transition"
            aria-label="Open navigation"
          >
            <Menu className="h-4 w-4" />
          </button>
          <span className="hidden sm:inline h-3 w-3 rounded-full bg-destructive/80" />
          <span className="hidden sm:inline h-3 w-3 rounded-full bg-syntax-string/80" />
          <span className="hidden sm:inline h-3 w-3 rounded-full bg-primary/80" />
          <span className="sm:ml-3 text-muted-foreground truncate">
            <span className="hidden sm:inline">kasmya@portfolio:~ — zsh — </span>
            {active.label}
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setAboutOpen(true)}
            title="about this design"
            className="flex items-center gap-1 rounded border border-border bg-background/50 px-2 py-1 text-muted-foreground hover:text-primary hover:border-primary/50 transition"
          >
            <Info className="h-3 w-3" />
            <span className="hidden sm:inline">about_this_site</span>
          </button>
          <button
            onClick={() => setPaletteOpen(true)}
            className="hidden md:flex items-center gap-2 rounded border border-border bg-background/50 px-2 py-1 text-muted-foreground hover:text-foreground hover:border-primary/50 transition"
          >
            <CommandIcon className="h-3 w-3" />
            <span>Press</span>
            <kbd className="rounded bg-muted px-1 text-[10px] text-foreground">⌘K</kbd>
          </button>
        </div>
      </header>

      <div className="flex flex-1 min-h-0">
        {/* Sidebar */}
        <aside className="hidden md:flex w-60 shrink-0 flex-col border-r border-border bg-sidebar">
          <div className="px-4 py-3 text-[10px] uppercase tracking-widest text-muted-foreground">
            Explorer
          </div>
          <div className="px-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-1 px-2 py-1">
              <span className="text-syntax-fn">▾</span>
              <span className="text-foreground">portfolio</span>
            </div>
            <nav className="ml-3 border-l border-border pl-2">
              {NAV.map((item) => {
                const Icon = item.icon;
                const isActive = item.to === location.pathname;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`flex items-center gap-2 rounded px-2 py-1.5 text-xs transition ${
                      isActive
                        ? "bg-accent/15 text-accent"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="mt-auto p-4 border-t border-border text-[11px] text-muted-foreground space-y-1">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-primary pulse-dot" />
              <span className="text-foreground">online · building</span>
            </div>
            <div className="text-syntax-comment">// open to opportunities</div>
            <a
              href="https://github.com/kasmya"
              target="_blank"
              rel="noreferrer"
              className="block text-accent hover:text-primary transition pt-1"
            >
              ↗ github.com/kasmya
            </a>
            <a
              href="https://linkedin.com/in/kasmya"
              target="_blank"
              rel="noreferrer"
              className="block text-accent hover:text-primary transition"
            >
              ↗ linkedin.com/in/kasmya
            </a>
          </div>
        </aside>

        {/* Tabs + content */}
        <main className="flex flex-1 min-w-0 flex-col">
          <div className="flex items-center gap-1 overflow-x-auto border-b border-border bg-background/40 px-2 text-xs">
            {NAV.filter((n) => n.to === location.pathname || n.to === "/").map((tab) => {
              const isActive = tab.to === location.pathname;
              return (
                <button
                  key={tab.to}
                  onClick={() => navigate({ to: tab.to })}
                  className={`flex items-center gap-2 border-r border-border px-3 py-2 transition ${
                    isActive
                      ? "bg-terminal text-foreground border-t-2 border-t-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="h-2 w-2 rounded-full bg-syntax-string" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative flex-1 overflow-y-auto">
            <MatrixRain className="fixed inset-0 z-0" />
            <div className="relative z-10">
              <Outlet />
            </div>
          </div>

          {/* Status bar */}
          <footer className="flex items-center justify-between gap-2 border-t border-border bg-primary/90 px-3 py-1 text-[11px] text-primary-foreground">
            <div className="flex items-center gap-3 min-w-0">
              <span className="flex items-center gap-1">
                <GitBranch className="h-3 w-3" /> main
              </span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="h-3 w-3" /> secure
              </span>
              <span className="hidden md:inline">UTF-8 · TypeScript · LF</span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="hidden sm:inline">Gurgaon, IN</span>
              <span className="flex items-center gap-1">
                <Wifi className="h-3 w-3" /> {time}
              </span>
            </div>
          </footer>
        </main>
      </div>

      {/* Mobile nav drawer */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden bg-background/80 backdrop-blur-sm"
          onClick={() => setMobileNavOpen(false)}
        >
          <aside
            className="absolute left-0 top-0 h-full w-72 max-w-[85%] flex flex-col border-r border-primary/30 bg-sidebar shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border bg-card px-3 py-2 text-xs">
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="h-2.5 w-2.5 rounded-full bg-destructive/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-syntax-string/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-primary/80" />
                <span className="ml-1">explorer</span>
              </div>
              <button
                onClick={() => setMobileNavOpen(false)}
                aria-label="Close navigation"
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="px-2 pt-3 text-xs text-muted-foreground overflow-y-auto flex-1">
              <div className="flex items-center gap-1 px-2 py-1">
                <span className="text-syntax-fn">▾</span>
                <span className="text-foreground">portfolio</span>
              </div>
              <nav className="ml-3 border-l border-border pl-2">
                {NAV.map((item) => {
                  const Icon = item.icon;
                  const isActive = item.to === location.pathname;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`flex items-center gap-2 rounded px-2 py-2 text-sm transition ${
                        isActive
                          ? "bg-accent/15 text-accent"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
            <div className="p-4 border-t border-border text-[11px] text-muted-foreground space-y-1">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-primary pulse-dot" />
                <span className="text-foreground">online · building</span>
              </div>
              <button
                onClick={() => {
                  setMobileNavOpen(false);
                  setPaletteOpen(true);
                }}
                className="mt-2 w-full flex items-center justify-center gap-2 rounded border border-border bg-background/50 px-2 py-1.5 text-muted-foreground hover:text-foreground hover:border-primary/50 transition"
              >
                <CommandIcon className="h-3 w-3" />
                <span>command palette</span>
              </button>
              <a
                href="https://github.com/kasmya"
                target="_blank"
                rel="noreferrer"
                className="block text-accent hover:text-primary transition pt-2"
              >
                ↗ github.com/kasmya
              </a>
              <a
                href="https://linkedin.com/in/kasmya"
                target="_blank"
                rel="noreferrer"
                className="block text-accent hover:text-primary transition"
              >
                ↗ linkedin.com/in/kasmya
              </a>
            </div>
          </aside>
        </div>
      )}

      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} nav={NAV} />

      {aboutOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
          onClick={() => setAboutOpen(false)}
        >
          <div
            className="relative max-w-lg w-full rounded-md border border-primary/40 bg-card shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border bg-background/40 px-4 py-2">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="h-2.5 w-2.5 rounded-full bg-destructive/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-syntax-string/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-primary/80" />
                <span className="ml-2">about_this_site.md</span>
              </div>
              <button
                onClick={() => setAboutOpen(false)}
                className="text-muted-foreground hover:text-foreground"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-sm text-muted-foreground leading-relaxed">
              <div className="text-xs text-syntax-comment">
                <span className="text-primary">$</span> cat why_a_terminal.md
              </div>
              <h2 className="text-base font-semibold text-foreground">
                <span className="text-syntax-keyword">#</span> why a terminal?
              </h2>
              <p>
                <span className="text-syntax-comment">// </span>
                i live in terminals — for SOC work, scripting, model training and most things i build. this site is a love letter to that environment: an IDE-style sidebar, a tab bar, a status footer, even a <kbd className="rounded bg-muted px-1 text-[10px] text-foreground">⌘K</kbd> command palette.
              </p>
              <p>
                every page is a <span className="text-syntax-fn">file</span> in the explorer. shell prompts, syntax-highlighted accents, ASCII art and a matrix-rain background are deliberate — they signal the kind of work i actually enjoy: low-level, precise, slightly playful.
              </p>
              <p>
                <span className="text-accent">tl;dr —</span>{" "}
                <span className="text-foreground">the design <em>is</em> the portfolio.</span> if it feels like home to you too, we'll probably get along.
              </p>
              <div className="text-xs text-syntax-comment pt-2 border-t border-border">
                tip: press <kbd className="rounded bg-muted px-1 text-[10px] text-foreground">⌘K</kbd> /{" "}
                <kbd className="rounded bg-muted px-1 text-[10px] text-foreground">Ctrl K</kbd> to jump anywhere.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
    </BootGate>
  );
}
