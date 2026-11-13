import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

import WaveSection from "./WaveSection.jsx";
import BubbleCat from "./BubbleCat.jsx";
import WindBackground from "./WindBackground.jsx";
import MLPredictor from "./MLPredictor.jsx";
import PrototypeVideo from "./PrototypeVideo.jsx";
import EkoNekoChatbot from "./src/EkoNekoChatbot.jsx";

import "./tower.css";
import "./ux-nav.css";
import { Step1Art, Step2Art, Step3Art } from "./StepArt.jsx";

const rise = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

function Butterfly({ className = "" }) {
  return (
    <span
      aria-hidden="true"
      className={`butterfly ${className}`}
    >
      <i />
      <b />
      <em />
    </span>
  );
}

function App() {
  const [activeSection, setActiveSection] = useState("top");

  useEffect(() => {
    const sections = ["top", "story", "how", "prototype", "ml-predictor", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: [0, 0.15, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const navLinkClass = (id) =>
    `ux-nav-link${activeSection === id ? " is-active" : ""}`;

  return (
    <main>

      {/* =====================================================
          NAVIGATION
      ===================================================== */}

      <nav className="nav wrap">
        <a
          className={`brand ux-brand${activeSection === "top" ? " is-active" : ""}`}
          href="#top"
          aria-label="EkoNeko home"
        >
          <img
            className="brand-logo"
            src="/logo.png"
            alt=""
          />
          <span>ekoneko</span>
        </a>

        <div className="nav-links" aria-label="Primary navigation">
          <a
            href="#story"
            className={navLinkClass("story")}
            aria-current={activeSection === "story" ? "page" : undefined}
          >
            Our story
          </a>
          <a
            href="#how"
            className={navLinkClass("how")}
            aria-current={activeSection === "how" ? "page" : undefined}
          >
            How it works
          </a>
          <a
            href="#prototype"
            className={navLinkClass("prototype")}
            aria-current={activeSection === "prototype" ? "page" : undefined}
          >
            The prototype
          </a>
        </div>

        <a
          className={`nav-pill ux-nav-pill${activeSection === "contact" ? " is-active" : ""}`}
          href="#contact"
          aria-current={activeSection === "contact" ? "page" : undefined}
        >
          Say hello <span>↗</span>
        </a>
      </nav>


      {/* =====================================================
          PAGE 1 — HERO
      ===================================================== */}

      <section
        className="hero wrap"
        id="top"
      >

        <div className="hero-copy">

          <motion.p
            className="eyebrow"
            initial="hidden"
            animate="visible"
            variants={rise}
          >
            <span className="eyebrow-dot" />
            A little science for a living planet
          </motion.p>


          <motion.h1
            initial="hidden"
            animate="visible"
            variants={{
              ...rise,
              visible: {
                ...rise.visible,
                transition: {
                  duration: 0.8,
                  delay: 0.08,
                },
              },
            }}
          >
            Small signals.
            <br />
            <em>Cleaner</em> futures.
          </motion.h1>


          <motion.p
            className="hero-text"
            initial="hidden"
            animate="visible"
            variants={{
              ...rise,
              visible: {
                ...rise.visible,
                transition: {
                  duration: 0.8,
                  delay: 0.18,
                },
              },
            }}
          >
            Meet EkoNeko — our curious little project exploring
            a more accessible way to sense tiny plastic particles
            in our environment.
          </motion.p>


          <motion.div
            className="hero-actions"
            initial="hidden"
            animate="visible"
            variants={{
              ...rise,
              visible: {
                ...rise.visible,
                transition: {
                  duration: 0.8,
                  delay: 0.25,
                },
              },
            }}
          >

            <a
              className="button button-light"
              href="#story"
            >
              Get to know us <span>↘</span>
            </a>

            <a
              className="text-link"
              href="#how"
            >
              Explore the science <span>→</span>
            </a>

          </motion.div>


          <div className="hero-note">
            <span className="note-line" />
            <span>Curiosity, with a purpose.</span>
          </div>

        </div>


        {/* HERO ART */}

        <div className="hero-art">

          <div className="art-glow" />

          <div className="orbit orbit-one" />

          <div className="orbit orbit-two" />

          {/* Original hero cat — KEEPING THIS */}
          <BubbleCat />

          <Butterfly
            className="butterfly-one"
          />

          <Butterfly
            className="butterfly-two"
          />

          <span className="particle-label label-one">
            tiny things matter
          </span>

          <span className="particle-label label-two">
            01 / curiosity
          </span>

        </div>


        <div className="hero-bottom">

          <span>
            DESIGNED WITH CARE
          </span>

          <span className="scroll-cue">
            <span />
            SCROLL A LITTLE
          </span>

          <span>
            EARTH, IN EVERY DETAIL
          </span>

        </div>

      </section>


      {/* =====================================================
          PAGE 2 — HOW IT WORKS
          NO EXTRA CATS
      ===================================================== */}

      <WaveSection
        id="how"

        /* Prototype video + splash */
        video={<PrototypeVideo />}

        header={

          <div className="how-heading">

            <div>

              <p className="eyebrow">
                <span className="eyebrow-dot" />
                THE IDEA, IN THREE STEPS
              </p>

              <h2>
                Light meets
                <br />
                <em>little particles.</em>
              </h2>

            </div>


            <p className="how-intro">
              A first look at the principle behind our prototype.
              The design is evolving, and each experiment helps
              us understand the signal a little better.
            </p>

          </div>

        }


        footer={

          <p className="science-note">

            <span>✳</span>

            This is a conceptual overview, not a
            claim of validated microplastic identification.
            Performance requires careful testing and calibration.

          </p>

        }

      >

        {/* =================================================
            STEP 01
        ================================================= */}

        <article className="step-card">

          <div className="step-top">

            <span>01</span>

            <span className="step-icon icon-sun">
              ✳
            </span>

          </div>


          <div className="step-illustration art">
            <Step1Art />
          </div>


          <h3>
            A beam of light
          </h3>


          <p>
            A controlled light source illuminates a sample during
            a sensing experiment.
          </p>

        </article>


        {/* =================================================
            STEP 02
        ================================================= */}

        <article className="step-card">

          <div className="step-top">

            <span>02</span>

            <span className="step-icon">
              ⌁
            </span>

          </div>


          <div className="step-illustration art">
            <Step2Art />
          </div>


          <h3>
            Light scatters
          </h3>


          <p>
            Particles can scatter light. The pattern depends on
            several properties of the sample.
          </p>

        </article>


        {/* =================================================
            STEP 03
        ================================================= */}

        <article className="step-card">

          <div className="step-top">

            <span>03</span>

            <span className="step-icon">
              ⌗
            </span>

          </div>


          <div className="step-illustration art">
            <Step3Art />
          </div>


          <h3>
            We study the signal
          </h3>


          <p>
            A sensor and analysis circuit help us observe and
            interpret the measured response.
          </p>

        </article>

      </WaveSection>


      {/* =====================================================
          PAGE 3 — OUR STORY
      ===================================================== */}

      <section
        className="intro section-pad"
        id="story"
      >

        <WindBackground />

        <div className="wrap intro-grid">


          <motion.div
            className="section-index"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={rise}
          >

            <span>01</span>

            <span className="index-rule" />

            <span>
              THE WHY
            </span>

          </motion.div>


          <motion.div
            className="intro-main"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={rise}
          >

            <p className="eyebrow dark-eyebrow">
              A SMALL QUESTION, A HIDDEN WORLD
            </p>


            <h2>
              What if the things
              <br />
              we can't see
              <br />
              <em>still leave a trace?</em>
            </h2>


            <p className="body-copy">
              Some of the smallest things around us can leave
              surprisingly visible clues. When light meets a tiny
              particle, it doesn't simply disappear — it changes,
              scatters, and carries information with it.
            </p>


            <p className="body-copy">
              <strong>That's where EkoNeko begins.</strong> We are
              exploring whether those tiny changes in light can
              become a signal we can observe, measure, and learn
              from — turning an invisible encounter into something
              we can investigate.
            </p>


            <a
              href="#how"
              className="under-link"
            >
              So… what happens when light meets a microplastic?
              <span>↗</span>
            </a>

          </motion.div>


          {/* Existing leaf artwork */}

          <div
            className="leaf-art"
            aria-hidden="true"
          >

            <span className="leaf-caption">
              LOOK CLOSER · THERE'S MORE TO SEE
            </span>

          </div>

        </div>

      </section>


      {/* =====================================================
          PROTOTYPE
      ===================================================== */}

      <section
        className="prototype section-pad"
        id="prototype"
      >

        <div className="wrap prototype-grid">


          <div className="prototype-art">

            <div className="prototype-ring ring-a" />

            <div className="prototype-ring ring-b" />


            <img
              className="prototype-img"
              src="/prototype.png"
              alt="Isometric faceted teal prototype housing with a glowing window and a central post"
            />


            <Butterfly
              className="prototype-butterfly"
            />


            <span className="prototype-caption">
              IN THE MAKING <span>✳</span>
            </span>

          </div>


          <div className="prototype-copy">

            <div className="section-index light-index">

              <span>02</span>

              <span className="index-rule" />

              <span>
                MADE BY LEARNING
              </span>

            </div>


            <p className="eyebrow">
              A work in progress
            </p>


            <h2>
              Real curiosity.
              <br />
              <em>Real tinkering.</em>
            </h2>


            <p>
              Behind the friendly face is a practical engineering
              project exploring laser scattering, signal
              measurement, circuit design, and a compact
              physical form.
            </p>


            <p>
              We share the process as it develops: the
              experiments, the unexpected results, and the
              things we still need to figure out.
            </p>


            <a
              className="button button-outline"
              href="#contact"
            >
              Follow the journey <span>↗</span>
            </a>

          </div>

        </div>

      </section>


      {/* =====================================================
          ML PREDICTOR
      ===================================================== */}

      <section
        className="ml-predictor-section section-pad"
        id="ml-predictor"
      >

        <div className="wrap">

          <MLPredictor />

        </div>

      </section>


      {/* =====================================================
          CONTACT
      ===================================================== */}

      <section
        className="closing section-pad"
        id="contact"
      >

        <div className="wrap closing-inner">

          <Butterfly
            className="closing-butterfly"
          />


          <p className="eyebrow dark-eyebrow">
            Curious minds welcome
          </p>


          <h2>
            Small things.
            <br />
            <em>Thoughtful change.</em>
          </h2>


          <p>
            EkoNeko is being built one experiment at a time.
          </p>


          <a
            className="button button-dark"
            href="mailto:ekonekoinnovations@gmail.com"
          >
            Let's talk <span>↗</span>
          </a>

          <a
            className="closing-email"
            href="mailto:ekonekoinnovations@gmail.com"
          >
            ekonekoinnovations@gmail.com
          </a>


          <span
            className="closing-doodle"
            aria-hidden="true"
          >
            ✳
          </span>

        </div>

      </section>


      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="footer">

        <div className="wrap footer-inner">

          <a
            className="brand footer-brand"
            href="#top"
          >

            <img
              className="brand-logo"
              src="/logo.png"
              alt=""
            />

            <span>
              ekoneko
            </span>

          </a>


          <span>
            Made with curiosity, care &amp; a little cat energy.
          </span>


          <a
            href="#top"
            className="back-top"
          >
            BACK TO TOP ↑
          </a>

        </div>

      </footer>


      {/* =====================================================
          CHATBOT
      ===================================================== */}

      <EkoNekoChatbot />

    </main>
  );
}

export default App;