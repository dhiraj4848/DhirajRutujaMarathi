"use client";

import { motion } from "framer-motion";
import { invite } from "@/lib/invite";
import { blurUp, inViewOnce, stagger } from "@/lib/motion";

export default function Venue() {
  const { venue } = invite;

  return (
    <section className="page-bg venue-bg" style={{ backgroundImage: "url('/asset/page%204.jpg')" }}>
      <motion.div
        className="venue-overlay"
        variants={stagger(0.2)}
        initial="hidden"
        whileInView="show"
        viewport={inViewOnce}
      >
        <motion.p variants={blurUp} className="script ov-script">विवाहस्थळ</motion.p>
        <motion.h2 variants={blurUp} className="caps venue-name">{venue.name}</motion.h2>
        <motion.p variants={blurUp} className="small venue-addr">{venue.address.join(", ")}</motion.p>

        {venue.qrImage && (
          <motion.img
            src={venue.qrImage}
            alt="Scan for directions to the venue"
            className="venue-qr"
            variants={blurUp}
          />
        )}
        <motion.p variants={blurUp} className="small venue-qr-cap">पत्ता शोधण्यासाठी QR स्कॅन करा</motion.p>

        <motion.div variants={blurUp} style={{ marginTop: 14 }}>
          <motion.a
            className="btn"
            href={venue.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -3, boxShadow: "0 10px 22px rgba(120,90,50,.25)" }}
            whileTap={{ scale: 0.96 }}
          >
            ⌖ नकाशावर मार्ग पहा
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}
