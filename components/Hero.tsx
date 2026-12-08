"use client";

import { motion } from "framer-motion";
import { invite } from "@/lib/invite";
import { blurUp, stagger } from "@/lib/motion";

const LOADER_DELAY = 1.7; // reveal text after the loader has faded

export default function Hero() {
  const { date } = invite;

  return (
    <section className="page-bg hero-bg" style={{ backgroundImage: "url('/asset/page%201.jpg')" }}>
      <motion.div
        className="hero-overlay"
        variants={stagger(0.3, LOADER_DELAY)}
        initial="hidden"
        animate="show"
      >
        <motion.p variants={blurUp} className="script ov-script">शुभविवाह</motion.p>
        <motion.h1 variants={blurUp} className="ov-name">{invite.groom}</motion.h1>
        <motion.p variants={blurUp} className="script ov-and">{invite.connector}</motion.p>
        <motion.h1 variants={blurUp} className="ov-name">{invite.bride}</motion.h1>
        <motion.p variants={blurUp} className="caps ov-sub">यांच्या रेशीमगाठी जुळत आहेत</motion.p>

        <motion.div variants={blurUp} className="ov-date">
          <span>{date.month}</span>
          <span className="d">{date.day}</span>
          <span>{date.year}</span>
        </motion.div>
        <motion.p variants={blurUp} className="caps ov-day">{date.weekday}</motion.p>
      </motion.div>
    </section>
  );
}
