import React from "react";
import { motion } from "framer-motion";
import "./PrototypeVideo.css";

export default function PrototypeVideo() {
  return (
    <section className="prototype-video-section">

      {/* =====================================================
          WATER SPLASH INTRO
          The splash happens FIRST.
          ===================================================== */}

      <motion.div
        className="water-splash-intro"
        initial={{ opacity: 1 }}
        animate={{
          opacity: [1, 1, 1, 0],
          scale: [0.35, 0.7, 1.05, 1.3],
        }}
        transition={{
          duration: 2.4,
          times: [0, 0.25, 0.7, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
      >

        {/* Main splash ring */}
        <motion.div
          className="splash-main-ring"
          initial={{ scale: 0.35, opacity: 0 }}
          animate={{
            scale: [0.35, 0.75, 1, 1.18],
            opacity: [0, 1, 0.9, 0],
          }}
          transition={{
            duration: 2.2,
            ease: "easeOut",
          }}
        />

        {/* Inner water ring */}
        <motion.div
          className="splash-inner-ring"
          initial={{ scale: 0.2, opacity: 0 }}
          animate={{
            scale: [0.2, 0.65, 1, 1.25],
            opacity: [0, 0.9, 0.6, 0],
          }}
          transition={{
            duration: 1.8,
            delay: 0.12,
            ease: "easeOut",
          }}
        />

        {/* Water splash fragments */}
        <span className="water-drop drop-1" />
        <span className="water-drop drop-2" />
        <span className="water-drop drop-3" />
        <span className="water-drop drop-4" />
        <span className="water-drop drop-5" />
        <span className="water-drop drop-6" />
        <span className="water-drop drop-7" />
        <span className="water-drop drop-8" />

        {/* Fine droplets */}
        <span className="tiny-drop tiny-1" />
        <span className="tiny-drop tiny-2" />
        <span className="tiny-drop tiny-3" />
        <span className="tiny-drop tiny-4" />
        <span className="tiny-drop tiny-5" />
        <span className="tiny-drop tiny-6" />

      </motion.div>


      {/* =====================================================
          VIDEO
          Video waits until splash has almost finished.
          ===================================================== */}

      <motion.div
        className="prototype-video-container"
        initial={{
          opacity: 0,
          scale: 0.94,
          y: 35,
        }}
        whileInView={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: 0.3,
        }}
        transition={{
          duration: 1.2,
          delay: 2.05,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <video
          className="prototype-video"
          src="/ekoneko-prototype.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />

        <div className="video-shine" />
      </motion.div>


      {/* =====================================================
          CAPTION
          ===================================================== */}

      <motion.div
        className="prototype-video-caption"
        initial={{
          opacity: 0,
          y: 10,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          duration: 0.8,
          delay: 2.8,
        }}
      >
        <span>EKONEKO · PROTOTYPE</span>

        <span className="caption-line" />

        <span>LIGHT · WATER · PARTICLES</span>
      </motion.div>

    </section>
  );
}