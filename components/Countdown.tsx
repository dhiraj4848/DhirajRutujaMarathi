"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { invite } from "@/lib/invite";

type Left = { days: number; hours: number; minutes: number; seconds: number };

function timeLeft(target: number): Left {
  const ms = Math.max(target - Date.now(), 0);
  return {
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor(ms / 3_600_000) % 24,
    minutes: Math.floor(ms / 60_000) % 60,
    seconds: Math.floor(ms / 1000) % 60,
  };
}

// One digit that rolls: the new value drops in from above, the old one exits below.
function RollingDigit({ value }: { value: string }) {
  return (
    <span className="cd-digit" style={{ position: "relative" }}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: "-100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: "inline-block" }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Unit({ value, label }: { value: number | null; label: string }) {
  const text = value === null ? "--" : String(value).padStart(2, "0");
  return (
    <div className="cd-unit">
      <div className="cd-digits">
        {text.split("").map((d, i) => (
          <RollingDigit key={i} value={d} />
        ))}
      </div>
      <span className="cd-label">{label}</span>
    </div>
  );
}

export default function Countdown() {
  // null until mounted, so server and client HTML match.
  const [left, setLeft] = useState<Left | null>(null);

  useEffect(() => {
    const target = new Date(invite.dateISO).getTime();
    setLeft(timeLeft(target));
    const id = setInterval(() => setLeft(timeLeft(target)), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      className="countdown-overlay"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.9 }}
    >
      <p className="script cd-heading">आमच्या शुभदिनाला उरले फक्त…</p>
      <div className="cd-grid">
        <Unit value={left?.days ?? null} label="दिवस" />
        <span className="cd-sep">:</span>
        <Unit value={left?.hours ?? null} label="तास" />
        <span className="cd-sep">:</span>
        <Unit value={left?.minutes ?? null} label="मिनिटे" />
        <span className="cd-sep">:</span>
        <Unit value={left?.seconds ?? null} label="सेकंद" />
      </div>
    </motion.div>
  );
}
