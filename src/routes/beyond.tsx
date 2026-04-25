import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Card } from "../components/Section";
import { Music, Waves, Bike, Footprints, Palette } from "lucide-react";

export const Route = createFileRoute("/beyond")({
  component: Beyond,
  head: () => ({
    meta: [
      { title: "Beyond Tech — Kasmya Bhatia" },
      {
        name: "description",
        content:
          "Beyond code: Kasmya plays ukulele & guitar, swims, cycles, runs, and loves to sketch, draw and paint.",
      },
    ],
  }),
});

const ASCII_HEART = [
  "    /\\_/\\        ┌────────────────────────────┐",
  "   ( o.o )       │  >> beyond_the_terminal    │",
  "    > ^ <        │  >> human.exe is running   │",
  "                 └────────────────────────────┘",
].join("\n");

const ASCII_GUITAR = [
  "   .-.        ___",
  "  (   )      /   \\___",
  "   '-'------|  o    |~~~~~|=|=|=|=|=|=|",
  "            |       |",
  "             \\_____/",
].join("\n");

const THINGS = [
  {
    title: "music",
    meta: "ukulele · guitar",
    Icon: Music,
    body: "i play ukulele and guitar — chord progressions are my favourite kind of debugging. core team @ music club (dhun) back in school.",
    tags: ["ukulele", "guitar", "songwriting"],
  },
  {
    title: "swim",
    meta: "endurance",
    Icon: Waves,
    body: "laps in the pool — quiet, rhythmic, and the only place my brain actually shuts up.",
    tags: ["pool", "open-water"],
  },
  {
    title: "cycle",
    meta: "long rides",
    Icon: Bike,
    body: "long rides whenever the weather plays nice. cardio + screen detox in one.",
    tags: ["roads", "weekends"],
  },
  {
    title: "run",
    meta: "track & road",
    Icon: Footprints,
    body: "active track & field athlete (sprint events) growing up — still chase a good sprint and the occasional long run.",
    tags: ["sprints", "5k"],
  },
  {
    title: "art",
    meta: "sketch · paint",
    Icon: Palette,
    body: "sketching, drawing and painting — pencil, ink and the occasional very ambitious watercolour. it keeps the analytical brain honest.",
    tags: ["sketch", "watercolour", "ink"],
  },
];

function Beyond() {
  return (
    <PageShell command="cat beyond_tech.txt" title="beyond_tech">
      <pre className="text-[10px] sm:text-xs text-primary glow-neon leading-tight whitespace-pre overflow-x-auto mb-6">
        {ASCII_HEART}
      </pre>

      <p className="text-sm text-muted-foreground max-w-2xl mb-6 leading-relaxed">
        <span className="text-syntax-comment">// outside the terminal —</span>{" "}
        i'm into music, moving my body, and making things with my hands. the
        short list:
      </p>

      {(() => {
        const top = THINGS.slice(0, 2);
        const bottom = THINGS.slice(2);
        const renderCard = (t: (typeof THINGS)[number]) => (
          <Card key={t.title} title={t.title} meta={t.meta}>
            <div className="flex items-start gap-3">
              <t.Icon className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <p className="text-foreground/90">{t.body}</p>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              {t.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-border bg-background/50 px-2 py-0.5 text-[11px] text-syntax-fn"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </Card>
        );
        return (
          <div className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">{top.map(renderCard)}</div>
            <div className="grid sm:grid-cols-3 gap-4">{bottom.map(renderCard)}</div>
          </div>
        );
      })()}

      <div className="mt-8 rounded-md border border-primary/30 bg-card/60 p-5">
        <pre className="text-[10px] sm:text-xs text-accent leading-tight whitespace-pre overflow-x-auto mb-3">
          {ASCII_GUITAR}
        </pre>
        <p className="text-sm text-muted-foreground">
          <span className="text-syntax-comment">// tldr:</span>{" "}
          <span className="text-foreground">
            6 strings, 4 strokes, 2 wheels, a sketchbook and a pair of running
            shoes.
          </span>
        </p>
      </div>
    </PageShell>
  );
}
