
import pandas as pd


def calculate_metrics(df: pd.DataFrame):
    total = len(df)

    detected = int((df["status"] == "detected").sum())
    not_detected = int((df["status"] == "not_detected").sum())
    inconclusive = int((df["status"] == "inconclusive").sum())

    conclusive = detected + not_detected
    detection_rate = (
        round((detected / conclusive) * 100, 2)
        if conclusive else 0
    )

    detected_rows = df[df["status"] == "detected"].copy()
    detected_particles = pd.to_numeric(
        detected_rows["particle_count"], errors="coerce"
    ).sum()

    detected_volume = pd.to_numeric(
        detected_rows["sample_volume_ml"], errors="coerce"
    ).sum()

    concentration = (
        round(detected_particles / (detected_volume / 1000), 2)
        if detected_volume > 0 else None
    )

    return {
        "data_source": "Simulated demo dataset",
        "total_readings": total,
        "detected_readings": detected,
        "not_detected_readings": not_detected,
        "inconclusive_readings": inconclusive,
        "detection_rate_percent": detection_rate,
        "detected_particle_total": int(detected_particles),
        "detected_sample_concentration_particles_per_litre": concentration
    }
