import type { ReactNode } from "react";

export function PageShell({
  command,
  title,
  children,
}: {
  command: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="relative scanline">
      <div className="grid-bg absolute inset-0 opacity-30 pointer-events-none" />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
        <div className="text-xs text-syntax-comment mb-2">
          <span className="text-primary">kasmya@soc</span>
          <span className="text-muted-foreground">:</span>
          <span className="text-syntax-fn">~/portfolio</span>
          <span className="text-muted-foreground">$ </span>
          <span className="text-foreground">{command}</span>
          <span className="cursor-blink" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-8 text-foreground">
          <span className="text-syntax-keyword">#</span> {title}
        </h1>
        {children}
      </div>
    </div>
  );
}

export function Card({
  title,
  meta,
  children,
}: {
  title: string;
  meta?: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-md border border-border bg-card p-5 hover:border-primary/40 transition group">
      <div className="flex items-start justify-between gap-4 mb-2">
        <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition">
          <span className="text-syntax-keyword">const</span>{" "}
          <span className="text-syntax-fn">{title}</span>
        </h3>
        {meta && <span className="text-xs text-syntax-comment shrink-0">{meta}</span>}
      </div>
      <div className="text-sm text-muted-foreground space-y-2 leading-relaxed">{children}</div>
    </div>
  );
}
