
import React, { useEffect, useState, useCallback } from "react";
import "./EkoNekoDashboard.css";

const API = (
  import.meta.env.VITE_API_BASE_URL ||
  "https://ekoneko-website.onrender.com"
).replace(/\/$/, "");

export default function EkoNekoDashboard() {
  const [summary, setSummary] = useState(null);
  const [sites, setSites] = useState([]);
  const [readings, setReadings] = useState([]);
  const [selectedSite, setSelectedSite] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const suffix = selectedSite
        ? `?site_id=${encodeURIComponent(selectedSite)}`
        : "";

      const [summaryRes, sitesRes, readingsRes] = await Promise.all([
        fetch(`${API}/api/demo/summary${suffix}`),
        fetch(`${API}/api/demo/sites`),
        fetch(
          `${API}/api/demo/readings${selectedSite
            ? `?site_id=${encodeURIComponent(selectedSite)}&limit=190`
            : "?limit=190"}`
        ),
      ]);

      if (!summaryRes.ok || !sitesRes.ok || !readingsRes.ok) {
        throw new Error("One or more dashboard requests failed.");
      }

      const [summaryData, sitesData, readingsData] = await Promise.all([
        summaryRes.json(),
        sitesRes.json(),
        readingsRes.json(),
      ]);

      setSummary(summaryData);
      setSites(sitesData.sites || []);
      setReadings(readingsData.readings || []);
    } catch (err) {
      console.error("EkoNeko dashboard:", err);
      setError(
        "Unable to load monitoring data. Check that the EkoNeko backend is running."
      );
    } finally {
      setLoading(false);
    }
  }, [selectedSite]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const formatDate = (value) => {
    if (!value) return "—";
    return new Date(value).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <section className="eko-dashboard section-pad" id="monitoring">
      <div className="eko-dashboard-wrap">

        <div className="eko-dashboard-heading">
          <p className="eko-dashboard-eyebrow">
            <span /> EkoNeko Environmental Intelligence
          </p>

          <h2>
            Water, <em>under observation.</em>
          </h2>

          <p className="eko-dashboard-intro">
            Explore microplastic detection readings, monitoring locations
            and optical signal information from the EkoNeko demonstration dataset.
          </p>
        </div>

        <div className="eko-demo-warning">
          <span className="eko-warning-dot" />
          DEMO MODE — SIMULATED DATA
          <span className="eko-warning-note">
            Not measurements from a physical sensor
          </span>
        </div>

        <div className="eko-dashboard-toolbar">
          <label htmlFor="eko-site-filter">Monitoring location</label>

          <select
            id="eko-site-filter"
            value={selectedSite}
            onChange={(e) => setSelectedSite(e.target.value)}
          >
            <option value="">All monitoring sites</option>
            {sites.map((site) => (
              <option key={site.site_id} value={site.site_id}>
                {site.site_name}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="eko-refresh-button"
            onClick={loadDashboard}
            disabled={loading}
          >
            {loading ? "Loading..." : "↻ Refresh data"}
          </button>
        </div>

        {error && <div className="eko-dashboard-error">{error}</div>}

        {loading && !summary ? (
          <div className="eko-dashboard-loading">
            Gathering environmental readings...
          </div>
        ) : summary ? (
          <>
            <div className="eko-stat-grid">
              <article className="eko-stat-card">
                <span>Total readings</span>
                <strong>{summary.total_readings}</strong>
                <small>Recorded observations</small>
              </article>

              <article className="eko-stat-card">
                <span>Detection rate</span>
                <strong>{summary.detection_rate_percent}%</strong>
                <small>Of all readings</small>
              </article>

              <article className="eko-stat-card">
                <span>Detected</span>
                <strong>{summary.detected}</strong>
                <small>Positive observations</small>
              </article>

              <article className="eko-stat-card">
                <span>Monitoring sites</span>
                <strong>{summary.sites_count}</strong>
                <small>Available locations</small>
              </article>
            </div>

            <div className="eko-dashboard-columns">
              <div className="eko-panel">
                <div className="eko-panel-heading">
                  <div>
                    <span className="eko-panel-kicker">OBSERVATION BREAKDOWN</span>
                    <h3>Detection overview</h3>
                  </div>
                </div>

                {[
                  {
                    label: "Detected",
                    value: summary.detected,
                    className: "detected",
                  },
                  {
                    label: "Not detected",
                    value: summary.not_detected,
                    className: "not-detected",
                  },
                  {
                    label: "Inconclusive",
                    value: summary.inconclusive,
                    className: "inconclusive",
                  },
                ].map((item) => {
                  const total = summary.total_readings || 1;
                  const percentage = (item.value / total) * 100;

                  return (
                    <div className="eko-bar-row" key={item.label}>
                      <div className="eko-bar-label">
                        <span>{item.label}</span>
                        <strong>{item.value}</strong>
                      </div>
                      <div className="eko-bar-track">
                        <div
                          className={`eko-bar-fill ${item.className}`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="eko-panel eko-sites-panel">
                <div className="eko-panel-heading">
                  <div>
                    <span className="eko-panel-kicker">FIELD LOCATIONS</span>
                    <h3>Monitoring sites</h3>
                  </div>
                </div>

                {sites.map((site) => (
                  <button
                    type="button"
                    className={`eko-site-row ${
                      selectedSite === site.site_id ? "active" : ""
                    }`}
                    key={site.site_id}
                    onClick={() =>
                      setSelectedSite(
                        selectedSite === site.site_id ? "" : site.site_id
                      )
                    }
                  >
                    <span className="eko-site-marker" />
                    <span className="eko-site-name">
                      <strong>{site.site_name}</strong>
                      <small>{site.site_id}</small>
                    </span>
                    <span className="eko-site-arrow">↗</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="eko-panel eko-readings-panel">
              <div className="eko-panel-heading">
                <div>
                  <span className="eko-panel-kicker">DATA EXPLORER</span>
                  <h3>Recent readings</h3>
                  <p>
                    {readings.length} records displayed
                  </p>
                </div>
              </div>

              <div className="eko-table-scroll">
                <table className="eko-readings-table">
                  <thead>
                    <tr>
                      <th>Reading ID</th>
                      <th>Location</th>
                      <th>Timestamp</th>
                      <th>Status</th>
                      <th>Confidence</th>
                      <th>Particles</th>
                    </tr>
                  </thead>

                  <tbody>
                    {readings.slice(0, 20).map((reading) => (
                      <tr key={reading.reading_id}>
                        <td>{reading.reading_id}</td>
                        <td>{reading.site_name}</td>
                        <td>{formatDate(reading.timestamp)}</td>
                        <td>
                          <span
                            className={`eko-status ${reading.status}`}
                          >
                            {reading.status.replace("_", " ")}
                          </span>
                        </td>
                        <td>
                          {reading.confidence == null
                            ? "—"
                            : `${(reading.confidence * 100).toFixed(0)}%`}
                        </td>
                        <td>
                          {reading.particle_count == null
                            ? "—"
                            : reading.particle_count}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="eko-dashboard-footnote">
              All displayed observations are simulated demonstration data.
              Inconclusive measurements remain unquantified.
            </p>
          </>
        ) : null}
      </div>
    </section>
  );
}
