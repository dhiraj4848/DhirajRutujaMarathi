"use client";

import { motion } from "framer-motion";
import { invite } from "@/lib/invite";
import { inViewOnce, stagger } from "@/lib/motion";
import SectionHeading from "./SectionHeading";

// Compact horizontal timeline — the three events side by side.
export default function ScheduleTimeline() {
  return (
    <div className="cele-timeline-wrap">
      <SectionHeading script="मंगल सोहळ्याचे" title="कार्यक्रम" />

      <motion.div
        className="htimeline"
        variants={stagger(0.18)}
        initial="hidden"
        whileInView="show"
        viewport={inViewOnce}
      >
        <motion.div
          className="htl-line"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={inViewOnce}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />

        {invite.schedule.map((item, i) => (
          <motion.div
            key={item.title + i}
            className="htl-item"
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            <span className="htl-dot" />
            <span className="htl-time">{item.time}</span>
            <p className="htl-title">{item.title}</p>
            {item.note && <p className="htl-note">{item.note}</p>}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
