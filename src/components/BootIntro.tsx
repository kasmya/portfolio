import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  onDone: () => void;
}

/**
 * Brand reveal with an orbiting sparkle ring around the name.
 * Waits for the user to tap/click/press a key to enter the portfolio.
 */
export function BootIntro({ onDone }: Props) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " " || e.key === "Escape") onDone();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onDone]);

  return (
    <motion.div
      key="intro"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
      className="fixed inset-0 z-[100] bg-terminal flex items-center justify-center px-6 cursor-pointer"
      onClick={onDone}
      role="button"
      tabIndex={0}
      aria-label="Tap to enter portfolio"
    >
      <div className="flex flex-col items-center gap-6">
        {/* Name + orbit ring */}
        <div className="relative flex items-center justify-center">
          {/* Orbit ring (slow rotation) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 -m-8 sm:-m-12 flex items-center justify-center pointer-events-none"
          >
            <motion.svg
              viewBox="0 0 400 160"
              className="w-[22rem] sm:w-[30rem] h-auto overflow-visible"
              animate={{ rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            >
              {/* Elliptical orbit */}
              <ellipse
                cx="200"
                cy="80"
                rx="190"
                ry="68"
                fill="none"
                stroke="hsl(var(--primary))"
                strokeOpacity="0.45"
                strokeWidth="1"
              />
              <ellipse
                cx="200"
                cy="80"
                rx="190"
                ry="68"
                fill="none"
                stroke="hsl(var(--primary))"
                strokeOpacity="0.15"
                strokeWidth="3"
              />
              {/* Sparkles riding the ring */}
              <Sparkle cx={10} cy={80} size={7} />
              <Sparkle cx={200} cy={12} size={5} />
              <Sparkle cx={390} cy={80} size={6} />
              <Sparkle cx={70} cy={140} size={4} />
            </motion.svg>
          </motion.div>

          {/* Static accent sparkles next to the name (like the reference image) */}
          <motion.div
            initial={{ opacity: 0, x: -8, y: -4 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="absolute -left-12 sm:-left-16 -top-6 sm:-top-8 pointer-events-none"
          >
            <SparkleIcon className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -4, y: 4 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="absolute -left-6 sm:-left-8 -top-2 pointer-events-none"
          >
            <SparkleIcon className="w-3 h-3 sm:w-4 sm:h-4 text-primary/80" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 4, y: -2 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="absolute left-2 sm:left-4 -top-7 sm:-top-9 pointer-events-none"
          >
            <SparkleIcon className="w-4 h-4 sm:w-5 sm:h-5 text-primary/90" />
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative font-mono text-2xl sm:text-3xl font-medium tracking-[0.18em] text-foreground"
          >
            kasmya<span className="text-primary">.</span>bhatia
          </motion.h1>
        </div>

        {/* Underline */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.7, delay: 0.25, ease: "easeInOut" }}
          style={{ transformOrigin: "left" }}
          className="h-px w-40 sm:w-56 bg-gradient-to-r from-transparent via-primary to-transparent"
        />

        {/* Tap-to-enter hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0.55, 1] }}
          transition={{
            duration: 2.4,
            delay: 0.9,
            times: [0, 0.25, 0.55, 0.8, 1],
            repeat: Infinity,
            repeatType: "loop",
            ease: "easeInOut",
          }}
          className="font-mono text-[10px] sm:text-xs tracking-[0.32em] uppercase text-muted-foreground"
        >
          tap anywhere to enter portfolio
        </motion.p>
      </div>
    </motion.div>
  );
}

function SparkleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 1.5l1.9 6.6 6.6 1.9-6.6 1.9L12 18.5l-1.9-6.6L3.5 10l6.6-1.9L12 1.5z" />
    </svg>
  );
}

function Sparkle({ cx, cy, size }: { cx: number; cy: number; size: number }) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <motion.path
        d={`M0 -${size} L${size * 0.35} -${size * 0.35} L${size} 0 L${size * 0.35} ${size * 0.35} L0 ${size} L-${size * 0.35} ${size * 0.35} L-${size} 0 L-${size * 0.35} -${size * 0.35} Z`}
        fill="hsl(var(--primary))"
        animate={{ opacity: [0.4, 1, 0.4], scale: [0.85, 1.15, 0.85] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      />
    </g>
  );
}

export function BootGate({ children }: { children: React.ReactNode }) {
  const [done, setDone] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const force = new URLSearchParams(window.location.search).get("intro") === "1";
    if (!force && sessionStorage.getItem("kasmya_booted")) {
      setDone(true);
    }
    setMounted(true);
    (window as unknown as { replayIntro?: () => void }).replayIntro = () => {
      sessionStorage.removeItem("kasmya_booted");
      setDone(false);
    };
  }, []);

  const finish = () => {
    if (typeof window !== "undefined") sessionStorage.setItem("kasmya_booted", "1");
    setDone(true);
  };

  if (!mounted) return <>{children}</>;

  return (
    <>
      <AnimatePresence>{!done && <BootIntro onDone={finish} />}</AnimatePresence>
      {children}
    </>
  );
}
