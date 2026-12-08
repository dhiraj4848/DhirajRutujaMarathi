"use client";

import { motion } from "framer-motion";
import { invite } from "@/lib/invite";

export default function Footer() {
  return (
    <motion.footer
      className="section footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <p style={{ fontStyle: "italic", color: "var(--ink-soft)", maxWidth: 420, margin: "0 auto" }}>
        {invite.closing}
      </p>
      <p className="script" style={{ fontSize: 34, fontWeight: 800, color: "var(--red)", marginTop: 10 }}>
        {invite.groom} &amp; {invite.bride}
      </p>
      <p className="caps small" style={{ marginTop: 6, color: "var(--red)" }}>{invite.family}</p>
    </motion.footer>
  );
}
