import React from "react";
import { motion } from "framer-motion";

import WaveSection from "./WaveSection.jsx";
import BubbleCat from "./BubbleCat.jsx";
import WindBackground from "./WindBackground.jsx";

import PrototypeVideo from "./PrototypeVideo.jsx";
import PrototypeReveal from "./PrototypeReveal.jsx";
import EndingScenery from "./EndingScenery.jsx";

import EkoNekoChatbot from "./src/EkoNekoChatbot.jsx";
import EkoNekoDashboard from "./EkoNekoDashboard.jsx";

import { Step1Art, Step2Art, Step3Art } from "./StepArt.jsx";

import "./ux-steps.css";
import "./ux-nav.css";
import "./tower.css";
import "./HeroLiquid.css";

/* ============================================================
   REVEAL ANIMATION
============================================================ */

const rise = {
  hidden: {
    opacity: 0,
    y: 18,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const delayed = (delay) => ({
  ...rise,

  visible: {
    ...rise.visible,

    transition: {
      duration: 0.8,
      delay,
    },
  },
});

/* ============================================================
   BUTTERFLY
============================================================ */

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

/* ============================================================
   EKONEKO ML PREDICTOR
============================================================ */

/* ============================================================
   EKONEKO RANDOM FOREST PREDICTOR
   Added alongside the original code. The original Raman
   predictor code below is retained unchanged but bypassed.
============================================================ */

function EkoNekoRandomForestPredictor() {
  const API_BASE_URL = (
    import.meta.env.VITE_API_BASE_URL || "https://ekoneko-website.onrender.com"
  ).replace(/\/$/, "");

  const initialFeatures = {
    speckle_contrast: 0.386,
    blur_score: 0.56,
    laser_power_mw: 4.83,
    capture_ok: 1,
  };

  const [features, setFeatures] = React.useState({ ...initialFeatures });
  const [result, setResult] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  const updateFeature = (name, value) => {
    setFeatures((current) => ({
      ...current,
      [name]: value === "" ? "" : Number(value),
    }));
    setResult(null);
    setError("");
  };

  const resetFeatures = () => {
    setFeatures({ ...initialFeatures });
    setResult(null);
    setError("");
  };

  const runPrediction = async () => {
    const keys = Object.keys(initialFeatures);
    const missing = keys.some(
      (key) => features[key] === "" || !Number.isFinite(Number(features[key]))
    );

    if (missing) {
      setError("Please enter a valid value for all four features.");
      return;
    }

    if (![0, 1].includes(Number(features.capture_ok))) {
      setError("Capture quality must be 0 (invalid) or 1 (valid).");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/model/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          speckle_contrast: Number(features.speckle_contrast),
          blur_score: Number(features.blur_score),
          laser_power_mw: Number(features.laser_power_mw),
          capture_ok: Number(features.capture_ok),
        }),
      });

      if (!response.ok) {
        const detail = await response.text();
        throw new Error(`API returned ${response.status}: ${detail}`);
      }

      const prediction = await response.json();
      setResult(prediction);
    } catch (problem) {
      console.error("EkoNeko prediction request failed:", problem);
      setError(
        `Could not connect to ${API_BASE_URL}. Check that the backend is running, ` +
        `the API URL is correct, and CORS allows this website. (${problem.message})`
      );
    } finally {
      setLoading(false);
    }
  };

  const probabilities = result?.class_probabilities || {};
  const detected = result?.result === "detected";
  const inputStyle = {
    width: "100%",
    boxSizing: "border-box",
    padding: "13px 14px",
    borderRadius: "14px",
    border: "1px solid #d5e0de",
    background: "#ffffff",
    color: "#163f3c",
    fontSize: "15px",
  };
  const labelStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    color: "#68817f",
    fontSize: "13px",
    fontWeight: 600,
  };

  return (
    <section
      className="section-pad ekoneko-ml-section"
      id="ml"
      style={{
        background: "linear-gradient(180deg, #f4f5ed 0%, #edf5f0 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="wrap" style={{ position: "relative", zIndex: 2 }}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={rise}
          style={{ marginBottom: "42px" }}
        >
          <p className="eyebrow dark-eyebrow" style={{ marginBottom: "18px" }}>
            <span className="eyebrow-dot" />
            EKONEKO ML LAB
          </p>
          <h2 style={{ maxWidth: "850px", marginBottom: "20px" }}>
            Read the pattern.
            <br />
            <em>Detect what may be hidden.</em>
          </h2>
          <p
            style={{
              maxWidth: "760px",
              fontSize: "17px",
              lineHeight: 1.8,
              color: "#527078",
            }}
          >
            Explore EkoNeko's trained Random Forest model. Enter the four
            image- and laser-derived features to classify the sample as
            microplastic detected or not detected.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: "26px",
            alignItems: "stretch",
          }}
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={rise}
            style={{
              background: "rgba(255,255,255,0.9)",
              border: "1px solid rgba(32,75,72,0.14)",
              borderRadius: "30px",
              padding: "clamp(22px, 4vw, 32px)",
              boxShadow: "0 20px 60px rgba(32,75,72,0.08)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "14px",
                marginBottom: "25px",
                flexWrap: "wrap",
              }}
            >
              <div>
                <h3 style={{ margin: 0, color: "#163f3c" }}>
                  Model input features
                </h3>
                <p style={{ margin: "7px 0 0", color: "#77908f" }}>
                  Four inputs required by the saved model
                </p>
              </div>
              <button
                type="button"
                onClick={resetFeatures}
                style={{
                  border: "1px solid #bfd1cf",
                  background: "#ffffff",
                  borderRadius: "999px",
                  padding: "10px 15px",
                  cursor: "pointer",
                }}
              >
                Reset values
              </button>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
                gap: "17px 14px",
              }}
            >
              <label style={labelStyle}>
                Speckle contrast
                <input
                  type="number"
                  step="any"
                  value={features.speckle_contrast}
                  onChange={(event) =>
                    updateFeature("speckle_contrast", event.target.value)
                  }
                  style={inputStyle}
                />
              </label>

              <label style={labelStyle}>
                Blur score
                <input
                  type="number"
                  step="any"
                  value={features.blur_score}
                  onChange={(event) =>
                    updateFeature("blur_score", event.target.value)
                  }
                  style={inputStyle}
                />
              </label>

              <label style={labelStyle}>
                Laser power (mW)
                <input
                  type="number"
                  step="any"
                  value={features.laser_power_mw}
                  onChange={(event) =>
                    updateFeature("laser_power_mw", event.target.value)
                  }
                  style={inputStyle}
                />
              </label>

              <label style={labelStyle}>
                Capture quality
                <select
                  value={features.capture_ok}
                  onChange={(event) =>
                    updateFeature("capture_ok", event.target.value)
                  }
                  style={inputStyle}
                >
                  <option value={1}>1 — Valid capture</option>
                  <option value={0}>0 — Invalid capture</option>
                </select>
              </label>
            </div>

            <button
              type="button"
              onClick={runPrediction}
              disabled={loading}
              style={{
                width: "100%",
                marginTop: "27px",
                padding: "17px",
                border: "none",
                borderRadius: "999px",
                background: loading ? "#527c77" : "#123f3b",
                color: "#ffffff",
                fontSize: "16px",
                fontWeight: 700,
                cursor: loading ? "wait" : "pointer",
              }}
            >
              {loading ? "Analyzing features..." : "Run microplastic detection →"}
            </button>

            {error && (
              <div
                role="alert"
                style={{
                  marginTop: "16px",
                  padding: "14px 16px",
                  borderRadius: "14px",
                  background: "#fff1f1",
                  color: "#a33d3d",
                  fontSize: "13px",
                  lineHeight: 1.6,
                  overflowWrap: "anywhere",
                }}
              >
                {error}
              </div>
            )}

            <p
              style={{
                margin: "17px 0 0",
                color: "#77908f",
                fontSize: "12px",
                lineHeight: 1.6,
              }}
            >
              Preset values are for API testing only. Meaningful sample
              assessment requires features extracted from the actual camera
              and sensor-processing pipeline.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={delayed(0.08)}
            style={{
              background: "linear-gradient(145deg, #15564f, #286f66)",
              borderRadius: "30px",
              padding: "clamp(25px, 4vw, 38px)",
              color: "#ffffff",
              minHeight: "440px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              boxShadow: "0 25px 70px rgba(21,86,79,0.18)",
            }}
          >
            {!result ? (
              <div style={{ textAlign: "center" }}>
                <div
                  aria-hidden="true"
                  style={{
                    width: "72px",
                    height: "72px",
                    margin: "0 auto 24px",
                    borderRadius: "50%",
                    border: "2px solid rgba(255,255,255,0.4)",
                    display: "grid",
                    placeItems: "center",
                    fontSize: "30px",
                  }}
                >
                  ◌
                </div>
                <h3 style={{ color: "#ffffff", marginBottom: "12px" }}>
                  Waiting for features
                </h3>
                <p style={{ color: "rgba(255,255,255,0.75)", lineHeight: 1.7 }}>
                  Enter the four model inputs, then run the EkoNeko classifier.
                </p>
              </div>
            ) : (
              <div>
                <p
                  style={{
                    textTransform: "uppercase",
                    letterSpacing: "2px",
                    fontSize: "12px",
                    opacity: 0.75,
                    marginBottom: "12px",
                  }}
                >
                  EKONEKO MODEL RESULT
                </p>
                <div
                  style={{
                    fontSize: "clamp(38px, 5vw, 58px)",
                    lineHeight: 1.05,
                    fontWeight: 700,
                    margin: "10px 0 14px",
                  }}
                >
                  {detected ? "Detected" : "Not detected"}
                </div>
                <p style={{ fontSize: "17px", opacity: 0.9, marginBottom: "28px" }}>
                  Class {result.prediction} · Probability{" "}
                  <strong>{(Number(result.probability) * 100).toFixed(1)}%</strong>
                </p>

                {[
                  ["Not detected · Class 0", probabilities["0"]],
                  ["Detected · Class 1", probabilities["1"]],
                ].map(([label, probability]) => (
                  <div key={label} style={{ marginBottom: "20px" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: "12px",
                        marginBottom: "7px",
                        fontSize: "14px",
                      }}
                    >
                      <span>{label}</span>
                      <strong>
                        {probability == null
                          ? "—"
                          : `${(Number(probability) * 100).toFixed(1)}%`}
                      </strong>
                    </div>
                    <div
                      style={{
                        height: "8px",
                        borderRadius: "99px",
                        background: "rgba(255,255,255,0.2)",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${Math.max(
                            0,
                            Math.min(100, Number(probability || 0) * 100)
                          )}%`,
                          height: "100%",
                          background: "#e7efe9",
                          borderRadius: "99px",
                          transition: "width 0.5s ease",
                        }}
                      />
                    </div>
                  </div>
                ))}

                <p
                  style={{
                    marginTop: "17px",
                    padding: "13px 15px",
                    borderRadius: "13px",
                    background: "rgba(255,255,255,0.11)",
                    color: "rgba(255,255,255,0.84)",
                    fontSize: "12px",
                    lineHeight: 1.6,
                  }}
                >
                  {result.disclaimer}
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function MLPredictor() {
  return <EkoNekoRandomForestPredictor />;

  const defaultFeatures = {
    mean_intensity: 100,
    std_intensity: 20,
    max_intensity: 500,
    min_intensity: 0,
    median_intensity: 90,
    rms_intensity: 120,
    spectral_energy: 1000000,
    peak_count: 10,
    dominant_peak_position: 1500,
    spectral_centroid: 1600,
    spectral_bandwidth: 500,
    spectral_entropy: 5,
  };

  const [features, setFeatures] = React.useState(defaultFeatures);

  const [result, setResult] = React.useState(null);

  const [loading, setLoading] = React.useState(false);

  const [error, setError] = React.useState("");

  const featureLabels = {
    mean_intensity: "Mean intensity",
    std_intensity: "Standard deviation",
    max_intensity: "Maximum intensity",
    min_intensity: "Minimum intensity",
    median_intensity: "Median intensity",
    rms_intensity: "RMS intensity",
    spectral_energy: "Spectral energy",
    peak_count: "Peak count",
    dominant_peak_position: "Dominant peak position",
    spectral_centroid: "Spectral centroid",
    spectral_bandwidth: "Spectral bandwidth",
    spectral_entropy: "Spectral entropy",
  };

  const handleChange = (key, value) => {
    setFeatures((previous) => ({
      ...previous,
      [key]: value === "" ? "" : Number(value),
    }));
  };

  const resetDemo = () => {
    setFeatures({ ...defaultFeatures });
    setResult(null);
    setError("");
  };

  const analyzeSample = async () => {
    setLoading(true);
    setResult(null);
    setError("");

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/predict",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(features),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();

        throw new Error(
          `Backend error ${response.status}: ${errorText}`
        );
      }

      const data = await response.json();

      setResult(data);
    } catch (err) {
      console.error("EkoNeko ML error:", err);

      setError(
        "Could not connect to the EkoNeko ML server. " +
        "Make sure FastAPI is running at http://127.0.0.1:8000."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="section-pad ekoneko-ml-section"
      id="ml"
      style={{
        background:
          "linear-gradient(180deg, #f4f5ed 0%, #edf5f0 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        className="wrap"
        style={{
          position: "relative",
          zIndex: 2,
        }}
      >

        {/* ======================================================
            ML HEADER
        ====================================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={rise}
          style={{
            marginBottom: "48px",
          }}
        >
          <p
            className="eyebrow dark-eyebrow"
            style={{
              marginBottom: "18px",
            }}
          >
            <span className="eyebrow-dot" />
            EKONEKO ML LAB
          </p>

          <h2
            style={{
              maxWidth: "850px",
              marginBottom: "22px",
            }}
          >
            Let the signal
            <br />
            <em>tell us something.</em>
          </h2>

          <p
            style={{
              maxWidth: "760px",
              fontSize: "17px",
              lineHeight: 1.8,
              color: "#527078",
            }}
          >
            A small experimental classifier trained on Raman
            reference data. Enter the 12 extracted signal features
            and EkoNeko will ask its ML model whether the sample
            looks like PE, PET, or PP.
          </p>
        </motion.div>

        {/* ======================================================
            ML TWO-COLUMN AREA
        ====================================================== */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "minmax(0, 1fr) minmax(0, 1fr)",
            gap: "28px",
            alignItems: "stretch",
          }}
        >

          {/* ====================================================
              INPUT CARD
          ==================================================== */}

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={rise}
            style={{
              background: "rgba(255,255,255,0.88)",
              border:
                "1px solid rgba(32,75,72,0.14)",
              borderRadius: "32px",
              padding: "32px",
              boxShadow:
                "0 20px 60px rgba(32,75,72,0.08)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "20px",
                marginBottom: "26px",
              }}
            >
              <div>
                <h3
                  style={{
                    margin: 0,
                    color: "#163f3c",
                  }}
                >
                  Signal features
                </h3>

                <p
                  style={{
                    margin: "7px 0 0",
                    color: "#77908f",
                  }}
                >
                  12 inputs used by the trained MLP
                </p>
              </div>

              <button
                type="button"
                onClick={resetDemo}
                style={{
                  border:
                    "1px solid #bfd1cf",
                  background: "#ffffff",
                  borderRadius: "999px",
                  padding: "10px 16px",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                Reset demo
              </button>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(2, minmax(0, 1fr))",
                gap: "17px 14px",
              }}
            >
              {Object.entries(features).map(
                ([key, value]) => (
                  <label
                    key={key}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "7px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "13px",
                        color: "#68817f",
                        fontWeight: 600,
                      }}
                    >
                      {featureLabels[key]}
                    </span>

                    <input
                      type="number"
                      value={value}
                      onChange={(event) =>
                        handleChange(
                          key,
                          event.target.value
                        )
                      }
                      style={{
                        width: "100%",
                        boxSizing: "border-box",
                        padding: "13px 14px",
                        borderRadius: "15px",
                        border:
                          "1px solid #d5e0de",
                        background: "#ffffff",
                        color: "#163f3c",
                        fontSize: "15px",
                        outline: "none",
                      }}
                    />
                  </label>
                )
              )}
            </div>

            <button
              type="button"
              onClick={analyzeSample}
              disabled={loading}
              style={{
                width: "100%",
                marginTop: "28px",
                padding: "17px",
                border: "none",
                borderRadius: "999px",
                background: loading
                  ? "#527c77"
                  : "#123f3b",
                color: "#ffffff",
                fontSize: "16px",
                fontWeight: 700,
                cursor: loading
                  ? "wait"
                  : "pointer",
                transition:
                  "transform 0.2s ease, background 0.2s ease",
              }}
            >
              {loading
                ? "Analyzing signal..."
                : "Analyze sample →"}
            </button>

            {error && (
              <div
                style={{
                  marginTop: "17px",
                  padding: "14px 16px",
                  borderRadius: "15px",
                  background: "#fff1f1",
                  color: "#a33d3d",
                  fontSize: "14px",
                  lineHeight: 1.55,
                }}
              >
                {error}
              </div>
            )}
          </motion.div>

          {/* ====================================================
              RESULT CARD
          ==================================================== */}

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={delayed(0.08)}
            style={{
              background:
                "linear-gradient(145deg, #15564f, #286f66)",
              borderRadius: "32px",
              padding: "38px",
              color: "#ffffff",
              minHeight: "500px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              boxShadow:
                "0 25px 70px rgba(21,86,79,0.18)",
            }}
          >
            {!result ? (
              <div
                style={{
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: "72px",
                    height: "72px",
                    margin: "0 auto 25px",
                    borderRadius: "50%",
                    border:
                      "2px solid rgba(255,255,255,0.4)",
                    display: "grid",
                    placeItems: "center",
                    fontSize: "30px",
                  }}
                >
                  ◌
                </div>

                <h3
                  style={{
                    color: "#ffffff",
                    marginBottom: "12px",
                  }}
                >
                  Waiting for a signal
                </h3>

                <p
                  style={{
                    color:
                      "rgba(255,255,255,0.72)",
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  Enter or replace the demo features,
                  <br />
                  then run the EkoNeko classifier.
                </p>
              </div>
            ) : (
              <div>
                <p
                  style={{
                    textTransform: "uppercase",
                    letterSpacing: "2px",
                    fontSize: "12px",
                    opacity: 0.7,
                    marginBottom: "10px",
                  }}
                >
                  EkoNeko prediction
                </p>

                <div
                  style={{
                    fontSize: "64px",
                    lineHeight: 1,
                    fontWeight: 700,
                    margin: "10px 0 18px",
                  }}
                >
                  {result.prediction}
                </div>

                <p
                  style={{
                    fontSize: "18px",
                    opacity: 0.85,
                    marginBottom: "32px",
                  }}
                >
                  Model confidence:{" "}
                  <strong>
                    {(
                      Number(result.confidence) * 100
                    ).toFixed(1)}
                    %
                  </strong>
                </p>

                <div>
                  {Object.entries(
                    result.probabilities || {}
                  ).map(
                    ([name, probability]) => (
                      <div
                        key={name}
                        style={{
                          marginBottom: "20px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent:
                              "space-between",
                            marginBottom: "7px",
                            fontSize: "14px",
                          }}
                        >
                          <span>{name}</span>

                          <span>
                            {(
                              Number(probability) *
                              100
                            ).toFixed(1)}
                            %
                          </span>
                        </div>

                        <div
                          style={{
                            height: "8px",
                            borderRadius: "99px",
                            background:
                              "rgba(255,255,255,0.18)",
                            overflow: "hidden",
                          }}
                        >
                          <div
                            style={{
                              width: `${
                                Number(
                                  probability
                                ) * 100
                              }%`,
                              height: "100%",
                              background:
                                "#e7efe9",
                              borderRadius:
                                "99px",
                              transition:
                                "width 0.5s ease",
                            }}
                          />
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* ======================================================
          RESPONSIVE NOTE
          Desktop layout is preserved.
          Existing CSS handles the rest of the website.
      ====================================================== */}
    </section>
  );
}

/* ============================================================
   APP
============================================================ */

function App() {
  return (
    <main>

      {/* ======================================================
          NAVIGATION
      ====================================================== */}

      <nav className="nav wrap">
        <a
          className="brand"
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

        <div className="nav-links">
          <a href="#story">
            Our story
          </a>

          <a href="#how">
            How it works
          </a>

          <a href="#prototype">
            The prototype
          </a>
          <a href="#monitoring">
            Monitoring
          </a>
        </div>

        <a
          className="nav-pill"
          href="#contact"
        >
          Say hello <span>↗</span>
        </a>
      </nav>

      {/* ======================================================
          PAGE 1 — HERO
      ====================================================== */}

      <section
        className="hero wrap"
        id="top"
      >

        {/* HERO TEXT */}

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
            variants={delayed(0.08)}
          >
            Small signals.
            <br />
            <em>Cleaner</em> futures.
          </motion.h1>

          <motion.p
            className="hero-text"
            initial="hidden"
            animate="visible"
            variants={delayed(0.18)}
          >
            Meet EkoNeko — our curious little project exploring
            a more accessible way to sense tiny plastic particles
            in our environment.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial="hidden"
            animate="visible"
            variants={delayed(0.25)}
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

            <span>
              Curiosity, with a purpose.
            </span>
          </div>
        </div>

        {/* HERO ART */}

        <div className="hero-art">

          {/* LIQUID GLASS */}

          <div
            className="hero-liquid"
            aria-hidden="true"
          />

          <div
            className="hero-liquid-ripple"
            aria-hidden="true"
          />

          <div
            className="hero-liquid-ripple ripple-two"
            aria-hidden="true"
          />

          {/* EXISTING HERO ART */}

          <div className="art-glow" />

          <div className="orbit orbit-one" />

          <div className="orbit orbit-two" />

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

        {/* HERO FOOTER */}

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

      {/* ======================================================
          PAGE 2 — HOW IT WORKS
      ====================================================== */}

      <WaveSection
        id="how"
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
              The design is evolving, and each experiment helps us
              understand the signal a little better.
            </p>
          </div>
        }
        footer={
          <p className="science-note">
            <span>✳</span>
            This is a conceptual overview, not a claim of
            validated microplastic identification. Performance
            requires careful testing and calibration.
          </p>
        }
      >

        {/* STEP 01 */}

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

        {/* STEP 02 */}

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

        {/* STEP 03 */}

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

      {/* ======================================================
          PROTOTYPE VIDEO
      ====================================================== */}

      <PrototypeVideo />

      {/* ======================================================
          PAGE 3 — OUR STORY
      ====================================================== */}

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
            <span>
              01
            </span>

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
              <strong>
                That's where EkoNeko begins.
              </strong>{" "}
              We are exploring whether those tiny changes in light
              can become a signal we can observe, measure, and
              learn from — turning an invisible encounter into
              something we can investigate.
            </p>

            <a
              href="#how"
              className="under-link"
            >
              So… what happens when light meets a microplastic?

              <span>
                ↗
              </span>
            </a>
          </motion.div>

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

      {/* ======================================================
          PROTOTYPE
      ====================================================== */}

      <section
        className="prototype section-pad"
        id="prototype"
      >
        <div className="wrap prototype-grid">

          {/* PROTOTYPE VISUAL */}

          <div className="prototype-art">
            <PrototypeReveal />

            <span className="prototype-caption">
              IN THE MAKING

              <span>
                ✳
              </span>
            </span>
          </div>

          {/* PROTOTYPE TEXT */}

          <div className="prototype-copy">

            <div className="section-index light-index">
              <span>
                02
              </span>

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
              project exploring laser scattering, signal measurement,
              circuit design, and a compact physical form.
            </p>

            <p>
              We share the process as it develops: the experiments,
              the unexpected results, and the things we still need
              to figure out.
            </p>

            <a
              className="button button-outline"
              href="#contact"
            >
              Follow the journey

              <span>
                ↗
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ======================================================
          ML PREDICTOR
          
          NEW SECTION
          
          IMPORTANT:
          It is inserted AFTER the prototype and BEFORE
          EndingScenery, so the original website structure
          remains intact.
      ====================================================== */}

      <MLPredictor />

      {/* ============================================================
          EKONEKO MONITORING DASHBOARD
      ============================================================ */}

      <EkoNekoDashboard />



      {/* ======================================================
          CONTACT / WARM ENDING
      ====================================================== */}

      <section
        className="closing section-pad"
        id="contact"
      >
        <EndingScenery />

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
            Let's talk

            <span>
              ↗
            </span>
          </a>

          <span
            className="closing-doodle"
            aria-hidden="true"
          >
            ✳
          </span>
        </div>
      </section>

      {/* ======================================================
          FOOTER
      ====================================================== */}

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

      {/* ======================================================
          CHATBOT
      ====================================================== */}

      <EkoNekoChatbot />

    </main>
  );
}

export default App;