"use client";

import { motion } from "framer-motion";
import { invite } from "@/lib/invite";
import { blurUp, inViewOnce, stagger } from "@/lib/motion";

export default function Welcome() {
  return (
    <section className="page-bg welcome-bg" style={{ backgroundImage: "url('/asset/page%202.jpg')" }}>
      <motion.div
        className="welcome-overlay"
        variants={stagger(0.22)}
        initial="hidden"
        whileInView="show"
        viewport={inViewOnce}
      >
        <motion.p variants={blurUp} className="script ov-script">सुस्वागतम्</motion.p>
        <motion.h2 variants={blurUp} className="caps ov-welcome-head">
          प्रिय आप्तेष्ट व मित्रपरिवार,
        </motion.h2>
        <motion.p variants={blurUp} className="ov-welcome-body">
          {invite.welcome}
          <br />
          {invite.welcomeTail}
        </motion.p>
      </motion.div>
    </section>
  );
}
