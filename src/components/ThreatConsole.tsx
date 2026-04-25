import { useEffect, useState } from "react";

type Event = {
  id: number;
  ts: string;
  src: string;
  evt: string;
  level: "INFO" | "WARN" | "ALERT" | "OK";
};

const SAMPLES: Omit<Event, "id" | "ts">[] = [
  { src: "192.168.4.21", evt: "TCP SYN scan detected", level: "WARN" },
  { src: "isolation_forest", evt: "anomaly_score=0.07 → benign", level: "OK" },
  { src: "yara/rule_42", evt: "match: suspicious_payload", level: "ALERT" },
  { src: "10.0.0.14", evt: "DNS exfil pattern flagged", level: "WARN" },
  { src: "fastapi/api", evt: "rate_limit hit /v1/scan", level: "INFO" },
  { src: "fed_node_03", evt: "model weights synced", level: "OK" },
  { src: "172.16.8.9", evt: "SQLi attempt blocked", level: "ALERT" },
  { src: "scapy/sniffer", evt: "1.2k packets/s ingest", level: "INFO" },
  { src: "webaudit/ext", evt: "missing CSP header", level: "WARN" },
  { src: "fed_node_01", evt: "YARA vote consensus 4/5", level: "OK" },
];

const LEVEL_CLR: Record<Event["level"], string> = {
  INFO: "text-syntax-fn",
  WARN: "text-syntax-string",
  ALERT: "text-destructive",
  OK: "text-primary",
};

function ts() {
  const d = new Date();
  return d.toTimeString().slice(0, 8);
}

export function ThreatConsole() {
  const [events, setEvents] = useState<Event[]>(() =>
    SAMPLES.slice(0, 5).map((s, i) => ({ ...s, id: i, ts: ts() }))
  );

  useEffect(() => {
    let id = events.length;
    const t = setInterval(() => {
      const sample = SAMPLES[Math.floor(Math.random() * SAMPLES.length)];
      setEvents((prev) => [{ ...sample, id: id++, ts: ts() }, ...prev].slice(0, 12));
    }, 1800);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="rounded-md border border-border bg-card overflow-hidden">
      <div className="flex items-center justify-between border-b border-border bg-background/50 px-3 py-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-primary pulse-dot" />
          <span className="text-muted-foreground">live_threat_stream.log</span>
        </div>
        <span className="text-syntax-comment">tail -f /var/log/soc</span>
      </div>
      <div className="font-mono text-[11px] leading-relaxed p-3 space-y-1 min-h-[280px]">
        {events.map((e) => (
          <div key={e.id} className="flex gap-2">
            <span className="text-syntax-comment">{e.ts}</span>
            <span className={`${LEVEL_CLR[e.level]} w-12 shrink-0`}>[{e.level}]</span>
            <span className="text-syntax-var w-32 shrink-0 truncate">{e.src}</span>
            <span className="text-foreground/90">{e.evt}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
