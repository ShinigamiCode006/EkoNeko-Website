import React, { Children, useEffect, useId, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import './wave.css';
import './steps.css';

const FIRST = 0.9; // seconds before the first wave reaches the shore
const STEP = 2.2; // seconds between each box (raise for an even slower story)

/* ---------- moving water: slow swells + drifting light ripples ---------- */
function Water() {
  const ref = useRef(null);

  useEffect(() => {
    const c = ref.current;
    const ctx = c.getContext('2d');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0,
      h = 0,
      raf = 0,
      visible = true;

    const fit = () => {
      const r = c.getBoundingClientRect();
      const d = Math.min(window.devicePixelRatio || 1, 2);

      w = r.width;
      h = r.height;

      c.width = w * d;
      c.height = h * d;

      ctx.setTransform(d, 0, 0, d, 0, 0);
    };

    const draw = (t) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);

      g.addColorStop(0, '#dde9e9');
      g.addColorStop(1, '#a8bdbf');

      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      for (let k = 0; k < 3; k++) {
        // soft swells rolling in
        ctx.beginPath();
        ctx.moveTo(0, h);

        for (let x = 0; x <= w; x += 16) {
          const y =
            h * (0.35 + k * 0.2) +
            Math.sin(
              x * 0.004 +
                t * 0.00025 * (k + 1) +
                k * 2
            ) *
              28 +
            Math.sin(
              x * 0.011 -
                t * 0.0004 +
                k
            ) *
              10;

          ctx.lineTo(x, y);
        }

        ctx.lineTo(w, h);
        ctx.closePath();

        ctx.fillStyle = `rgba(63,115,115,${
          0.07 + k * 0.04
        })`;

        ctx.fill();
      }

      ctx.lineWidth = 1.2;

      // sunlight ripples on the surface
      for (let i = 0; i < 16; i++) {
        const y0 = ((i + 0.5) / 16) * h;

        ctx.beginPath();

        for (let x = 0; x <= w; x += 14) {
          const y =
            y0 +
            Math.sin(
              x * 0.008 +
                t * 0.0004 * (1 + i * 0.05) +
                i
            ) *
              16 +
            Math.sin(
              x * 0.019 -
                t * 0.0006 +
                i * 2
            ) *
              7;

          if (x) {
            ctx.lineTo(x, y);
          } else {
            ctx.moveTo(x, y);
          }
        }

        ctx.strokeStyle = `rgba(255,255,255,${
          0.22 +
          0.2 *
            Math.sin(
              i + t * 0.0005
            ) **
              2
        })`;

        ctx.stroke();
      }
    };

    const loop = (t) => {
      if (visible) draw(t);
      raf = requestAnimationFrame(loop);
    };

    fit();

    if (still) {
      draw(0);
    } else {
      raf = requestAnimationFrame(loop);
    }

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
      }
    );

    io.observe(c);

    window.addEventListener('resize', fit);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="wave-water"
      aria-hidden="true"
    />
  );
}

/* ---------- dolphins: leap in an arc behind the boxes ---------- */

function Dolphin({ src = '/dolphin.png', className = '' }) {
  return <img src={src} alt="" aria-hidden="true" className={`dolphin ${className}`} />;
}

/* ---------- the section: wrap your three boxes in this ---------- */

export default function WaveSection({
  children,
  header,
  id,
  dolphinSrc,

  // NEW: allows PrototypeVideo.jsx to be inserted
  video,
}) {
  const ref = useRef(null);

  const seen = useInView(ref, {
    once: true,
    margin: '-25% 0px',
  });

  const calm = useReducedMotion();

  return (
    <section
      ref={ref}
      id={id}
      className={`wave-section${
        seen ? ' is-in' : ''
      }`}
    >
      <Water />

      <Dolphin src={dolphinSrc} className="dolphin-a" />

      <Dolphin src={dolphinSrc} className="dolphin-b" />

      <div className="wave-content">

        {header}

        {/* =================================================
            NEW: PROTOTYPE VIDEO + SPLASH
            This does NOT change the existing cards.
            It simply places the video before them.
            ================================================= */}

        {video && (
          <motion.div
            className="video-reveal-wrapper"
            initial={{
              opacity: 0,
              y: 60,
              scale: 0.96,
            }}
            animate={
              seen
                ? {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }
                : {}
            }
            transition={{
              duration: 1.2,
              delay: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {video}
          </motion.div>
        )}

        {/* =================================================
            EXISTING THREE CARDS — UNCHANGED
            ================================================= */}

        <div className="wave-grid">
          {Children.toArray(children).map(
            (child, i) => {
              const delay = calm
                ? 0
                : FIRST + i * STEP;

              return (
                <motion.div
                  key={i}
                  className="wave-card"
                  initial={{
                    opacity: 0,
                    y: 90,
                  }}
                  animate={
                    seen
                      ? {
                          opacity: 1,
                          y: [90, -10, 0],
                        }
                      : {}
                  }
                  transition={{
                    opacity: {
                      duration: calm
                        ? 0.2
                        : 1.8,
                      delay,
                    },

                    y: {
                      duration: calm
                        ? 0.2
                        : 2.8,
                      delay,
                      times: [0, 0.7, 1],
                      ease: 'easeInOut',
                    },
                  }}
                >
                  {child}

                  {!calm && (
                    <motion.span
                      className="wave-wash"
                      initial={{
                        y: '100%',
                        opacity: 0,
                      }}
                      animate={
                        seen
                          ? {
                              y: [
                                '100%',
                                '-110%',
                              ],
                              opacity: [
                                0,
                                0.9,
                                0,
                              ],
                            }
                          : {}
                      }
                      transition={{
                        duration: 2.6,
                        delay,
                        ease: 'easeInOut',
                      }}
                    />
                  )}
                </motion.div>
              );
            }
          )}
        </div>
      </div>
    </section>
  );
}