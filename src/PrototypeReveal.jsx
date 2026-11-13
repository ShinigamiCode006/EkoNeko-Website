import React from "react";
import { motion } from "framer-motion";
import "./PrototypeReveal.css";

function PrototypeReveal() {
  return (
    <section className="prototype-reveal" id="prototype">
      <div className="prototype-reveal-glow" />

      <motion.div
        className="prototype-reveal-product"
        initial={{
          opacity: 0,
          y: -180,
          scale: 0.92,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        viewport={{
          once: true,
          amount: 0.35,
        }}
        transition={{
          duration: 1.5,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <img
          src="/ekoneko-prototype-transparent.png"
          alt="EkoNeko microplastic sensor prototype"
        />
      </motion.div>
    </section>
  );
}

export default PrototypeReveal;