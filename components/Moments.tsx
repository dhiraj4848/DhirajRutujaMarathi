"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { invite, type Moment } from "@/lib/invite";
import SectionHeading from "./SectionHeading";

const TILTS = [-3, 4, -2, 3, -4];

function Polaroid({
  moment,
  index,
  total,
  progress,
}: {
  moment: Moment;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const steps = Math.max(total - 1, 1);
  const enterStart = (index - 1) / steps;
  const enterEnd = index / steps;
  const tilt = TILTS[index % TILTS.length];

  // Cards after the first slide up from below the screen, tilted, and land on the stack.
  const y = useTransform(progress, [enterStart, enterEnd], index === 0 ? ["0vh", "0vh"] : ["110vh", "0vh"]);
  const rotate = useTransform(progress, [enterStart, enterEnd], index === 0 ? [tilt, tilt] : [tilt * 3, tilt]);
  // When the next card arrives, this one sinks back a little.
  const scale = useTransform(progress, [enterEnd, enterEnd + 1 / steps], [1, 0.92]);

  return (
    <motion.figure className="polaroid" style={{ y, rotate, scale, zIndex: index }}>
      <div className="photo" style={{ backgroundImage: `url(${moment.src}), linear-gradient(135deg, #f1dcc0, #d9b98c)` }} />
      <figcaption>{moment.caption}</figcaption>
    </motion.figure>
  );
}

export default function Moments() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = invite.moments.length;

  return (
    // Height gives each extra photo about 80vh of scroll while the stage stays pinned.
    <section ref={ref} style={{ position: "relative", height: `${100 + (n - 1) * 80}svh` }}>
      <div className="moments-stage" style={{ backgroundImage: "url('/asset/our%20movment.png')" }}>
        <SectionHeading script="आठवणींच्या पानांतून" title="आमचे सुंदर क्षण" />
        <motion.div
          className="polaroid-area"
          initial={{ opacity: 0, y: 160, rotate: -8 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 60, damping: 16 }}
        >
          {invite.moments.map((m, i) => (
            <Polaroid key={m.src + i} moment={m} index={i} total={n} progress={scrollYProgress} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
