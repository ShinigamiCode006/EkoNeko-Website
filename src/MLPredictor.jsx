
import React, { useState } from "react";
import "./MLPredictor.css";

const FEATURE_NAMES = [
  "R2_600_1000_area",
  "peak_7_prominence",
  "peak_6_prominence",
  "peak_8_prominence",
  "peak_5_prominence",
  "R1_200_600_area",
  "n_detected_peaks",
  "peak_7_intensity",
  "peak_2_intensity",
  "R4_1400_1800_area",
  "peak_7_position",
  "peak_3_width_points",
];

const API_URL = "http://127.0.0.1:8000/api/predict";

export default function MLPredictor() {
  const [values, setValues] = useState(
    Object.fromEntries(FEATURE_NAMES.map((name) => [name, ""]))
  );
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function updateValue(name, value) {
    setValues((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setResult(null);

    const features = FEATURE_NAMES.map((name) =>
      Number(values[name])
    );

    if (
      FEATURE_NAMES.some((name) => values[name].trim() === "") ||
      features.some((value) => !Number.isFinite(value))
    ) {
      setError("Please enter a valid number for all 12 features.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ features }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail
            ? JSON.stringify(data.detail)
            : "Prediction request failed."
        );
      }

      setResult(data);
    } catch (err) {
      setError(
        err.message ||
          "Cannot connect to the ML API. Check that your backend is running."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="ml-section" id="ml-predictor">
      <div className="ml-panel">
        <p className="ml-eyebrow">EKONEKO · MACHINE LEARNING</p>

        <h2>Meet the <span>Small MLP</span></h2>

        <p className="ml-description">
          Explore the Raman-spectrum features used by our trained
          model. Enter measured or preprocessed feature values to
          request a prediction.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="ml-grid">
            {FEATURE_NAMES.map((name) => (
              <label className="ml-field" key={name}>
                <span>{name.replaceAll("_", " ")}</span>

                <input
                  type="number"
                  step="any"
                  value={values[name]}
                  onChange={(event) =>
                    updateValue(name, event.target.value)
                  }
                  placeholder="Enter measured value"
                  required
                />
              </label>
            ))}
          </div>

          <button
            className="ml-submit"
            type="submit"
            disabled={loading}
          >
            {loading ? "Analysing..." : "Predict polymer →"}
          </button>
        </form>

        {error && (
          <p className="ml-error" role="alert">
            {error}
          </p>
        )}

        {result && (
          <div className="ml-result" aria-live="polite">
            <p className="ml-eyebrow">MODEL OUTPUT</p>

            <h3>Predicted class: {result.predicted_class}</h3>

            <p>Model: {result.model}</p>

            <div className="ml-probabilities">
              {Object.entries(result.probabilities || {}).map(
                ([label, probability]) => (
                  <div className="ml-probability" key={label}>
                    <div className="ml-probability-label">
                      <span>{label}</span>
                      <strong>
                        {(probability * 100).toFixed(2)}%
                      </strong>
                    </div>

                    <div className="ml-track">
                      <div
                        className="ml-fill"
                        style={{
                          width: `${Math.max(
                            0,
                            Math.min(100, probability * 100)
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                )
              )}
            </div>

            <p className="ml-note">
              These are model-estimated class probabilities, not
              proof of polymer identity. Results depend on valid
              inputs and model validation.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
