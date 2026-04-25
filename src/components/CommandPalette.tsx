import { useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { Search, ArrowRight } from "lucide-react";

type NavItem = { to: string; label: string; icon: LucideIcon };

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  nav: readonly NavItem[];
}

export function CommandPalette({ open, onOpenChange, nav }: Props) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  if (!open) return null;

  const filtered = nav.filter(
    (n) =>
      n.label.toLowerCase().includes(query.toLowerCase()) ||
      n.to.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-background/70 backdrop-blur-sm pt-24 px-4"
      onClick={() => onOpenChange(false)}
    >
      <div
        className="w-full max-w-xl rounded-md border border-border bg-card shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-border px-3 py-3">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") onOpenChange(false);
              if (e.key === "Enter" && filtered[0]) {
                navigate({ to: filtered[0].to });
                onOpenChange(false);
              }
            }}
            placeholder="Type a command or page…"
            className="flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
          <kbd className="rounded bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">
            ESC
          </kbd>
        </div>
        <div className="max-h-80 overflow-y-auto py-1">
          {filtered.length === 0 && (
            <div className="px-4 py-6 text-center text-xs text-muted-foreground">
              No matches. Try "projects" or "contact".
            </div>
          )}
          {filtered.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.to}
                onClick={() => {
                  navigate({ to: item.to });
                  onOpenChange(false);
                }}
                className="flex w-full items-center gap-3 px-3 py-2 text-left text-sm hover:bg-accent/15 hover:text-accent transition"
              >
                <Icon className="h-4 w-4 text-muted-foreground" />
                <span className="flex-1">{item.label}</span>
                <span className="text-xs text-muted-foreground">{item.to}</span>
                <ArrowRight className="h-3 w-3 text-muted-foreground" />
              </button>
            );
          })}
        </div>
        <div className="border-t border-border px-3 py-2 text-[10px] text-muted-foreground flex justify-between">
          <span>↑↓ navigate · ↵ open</span>
          <span className="text-syntax-comment">// kasmya.cli v1.0</span>
        </div>
      </div>
    </div>
  );
}
