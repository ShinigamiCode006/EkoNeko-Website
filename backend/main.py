import os
import io
import json
from pathlib import Path
from datetime import date

import joblib
import pandas as pd
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, StreamingResponse
from pydantic import BaseModel, Field


BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "ekoneko_seed_data" / "ekoneko_seed_data"
FRAMES_DIR = DATA_DIR / "frames"

READINGS_FILE = DATA_DIR / "readings.csv"
SITES_FILE = DATA_DIR / "sites.json"
RAINFALL_FILE = DATA_DIR / "rainfall.csv"

# Saved EkoNeko Random Forest pipeline (scikit-learn 1.7.2).
MODEL_PATH = BASE_DIR / "ml" / "saved_models" / "ekoneko_demo_model.joblib"
MODEL_FEATURES = [
    "speckle_contrast",
    "blur_score",
    "laser_power_mw",
    "capture_ok",
]

# Load the model once when the API starts. If loading fails, demo-data
# endpoints remain available and only the ML prediction endpoint is disabled.
try:
    EKO_MODEL = joblib.load(MODEL_PATH)
    MODEL_LOAD_ERROR = None
except Exception as exc:
    EKO_MODEL = None
    MODEL_LOAD_ERROR = str(exc)


app = FastAPI(
    title="EkoNeko Demo API",
    description="API for the simulated EkoNeko dataset and saved demonstration ML model",
    version="1.1.0",
)

origins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174",
    "https://ekoneko.vercel.app",
]

extra_origins = os.getenv("FRONTEND_ORIGINS", "")
origins.extend(
    origin.strip()
    for origin in extra_origins.split(",")
    if origin.strip()
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_origin_regex=r"https://eko-neko-website\.vercel\.app",
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


class EkoNekoPredictionInput(BaseModel):
    speckle_contrast: float = Field(
        description="Speckle contrast feature extracted from the captured image"
    )
    blur_score: float = Field(
        description="Image blur score calculated by the capture pipeline"
    )
    laser_power_mw: float = Field(
        description="Measured laser power in milliwatts"
    )
    capture_ok: int = Field(
        ge=0,
        le=1,
        description="Capture quality flag: 1 for valid, 0 for invalid"
    )


def load_readings():
    if not READINGS_FILE.exists():
        raise HTTPException(status_code=500, detail="Readings dataset not found")

    return pd.read_csv(READINGS_FILE)


def clean_records(df):
    """Convert pandas missing values to JSON null."""
    cleaned = df.astype(object).where(pd.notna(df), None)
    return cleaned.to_dict(orient="records")


def load_sites():
    if not SITES_FILE.exists():
        raise HTTPException(status_code=500, detail="Sites file not found")

    with open(SITES_FILE, "r", encoding="utf-8") as file:
        return json.load(file)


def filter_readings(df, site_id=None, status=None,
                    start_date=None, end_date=None):
    if site_id:
        df = df[df["site_id"].astype(str) == site_id]

    if status:
        df = df[df["status"].astype(str).str.lower() == status.lower()]

    timestamps = pd.to_datetime(df["timestamp"], errors="coerce")

    if start_date:
        df = df[timestamps.dt.date >= date.fromisoformat(start_date)]

    if end_date:
        timestamps = pd.to_datetime(df["timestamp"], errors="coerce")
        df = df[timestamps.dt.date <= date.fromisoformat(end_date)]

    return df


@app.get("/")
def home():
    return {
        "project": "EkoNeko",
        "status": "online",
        "mode": "demo",
        "data_source": "simulated",
        "ml_model_status": "loaded" if EKO_MODEL is not None else "unavailable",
    }


@app.get("/api/demo/health")
def health():
    return {
        "status": "online",
        "mode": "demo",
        "data_source": "simulated",
    }


@app.get("/api/model/health")
def model_health():
    if EKO_MODEL is None:
        return {
            "status": "unavailable",
            "model": "ekoneko_demo_model",
            "detail": MODEL_LOAD_ERROR,
        }

    return {
        "status": "ready",
        "model": "ekoneko_demo_model",
        "model_type": "RandomForestClassifier",
        "classes": [int(value) for value in EKO_MODEL.classes_],
        "features": MODEL_FEATURES,
        "target_mapping": {
            "0": "not_detected",
            "1": "detected",
        },
    }


@app.post("/api/model/predict")
def predict_microplastic(payload: EkoNekoPredictionInput):
    """
    Run the saved EkoNeko binary classifier using four extracted features.
    This endpoint does not capture an image or read a physical sensor.
    """
    if EKO_MODEL is None:
        raise HTTPException(
            status_code=503,
            detail=f"EkoNeko ML model is unavailable: {MODEL_LOAD_ERROR}",
        )

    input_data = pd.DataFrame(
        [[
            payload.speckle_contrast,
            payload.blur_score,
            payload.laser_power_mw,
            payload.capture_ok,
        ]],
        columns=MODEL_FEATURES,
    )

    try:
        predicted_class = int(EKO_MODEL.predict(input_data)[0])
        probabilities = EKO_MODEL.predict_proba(input_data)[0]
    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail=f"Model inference failed: {str(exc)}",
        )

    probability_by_class = {
        str(int(class_value)): round(float(probability), 6)
        for class_value, probability in zip(EKO_MODEL.classes_, probabilities)
    }

    return {
        "model": "ekoneko_demo_model",
        "model_type": "RandomForestClassifier",
        "prediction": predicted_class,
        "result": "detected" if predicted_class == 1 else "not_detected",
        "probability": probability_by_class.get(str(predicted_class)),
        "class_probabilities": probability_by_class,
        "input_features": payload.model_dump(),
        "mode": "model_inference_demo",
        "data_source": "user_supplied_features",
        "disclaimer": (
            "This is a model prediction from supplied feature values. "
            "It is not a live sensor measurement or laboratory confirmation."
        ),
    }


@app.get("/api/demo/sites")
def get_sites():
    return {
        "mode": "demo",
        "data_source": "simulated",
        "sites": load_sites(),
    }


@app.get("/api/demo/summary")
def get_summary(site_id: str = None):
    df = load_readings()
    df = filter_readings(df, site_id=site_id)

    counts = df["status"].value_counts().to_dict()

    detected = int(counts.get("detected", 0))
    not_detected = int(counts.get("not_detected", 0))
    inconclusive = int(counts.get("inconclusive", 0))

    return {
        "mode": "demo",
        "data_source": "simulated",
        "total_readings": int(len(df)),
        "detected": detected,
        "not_detected": not_detected,
        "inconclusive": inconclusive,
        "sites_count": int(df["site_id"].nunique()),
        "detection_rate_percent": round(
            detected / (detected + not_detected) * 100, 2
        ) if detected + not_detected else None,
    }


@app.get("/api/demo/readings")
def get_readings(
    site_id: str = None,
    status: str = None,
    start_date: str = None,
    end_date: str = None,
    limit: int = Query(default=190, ge=1, le=1000),
    offset: int = Query(default=0, ge=0),
):
    df = load_readings()
    df = filter_readings(
        df, site_id, status, start_date, end_date
    )

    total = len(df)
    df = df.iloc[offset:offset + limit]

    return {
        "mode": "demo",
        "data_source": "simulated",
        "total": int(total),
        "limit": limit,
        "offset": offset,
        "readings": clean_records(df),
    }


@app.get("/api/demo/readings/{reading_id}")
def get_reading(reading_id: str):
    df = load_readings()
    result = df[df["reading_id"].astype(str) == reading_id]

    if result.empty:
        raise HTTPException(status_code=404, detail="Reading not found")

    return {
        "mode": "demo",
        "data_source": "simulated",
        "reading": clean_records(result)[0],
    }


@app.get("/api/demo/readings/{reading_id}/frame")
def get_frame(reading_id: str):
    df = load_readings()
    result = df[df["reading_id"].astype(str) == reading_id]

    if result.empty:
        raise HTTPException(status_code=404, detail="Reading not found")

    frame_name = str(result.iloc[0]["frame_file"])
    filename = Path(frame_name).name
    frame_path = (FRAMES_DIR / filename).resolve()

    if frame_path.parent != FRAMES_DIR.resolve():
        raise HTTPException(status_code=400, detail="Invalid frame path")

    if not frame_path.is_file():
        raise HTTPException(status_code=404, detail="Frame not found")

    return FileResponse(frame_path, media_type="image/png")


@app.get("/api/demo/trends")
def get_trends(site_id: str = None):
    df = load_readings()
    df = filter_readings(df, site_id=site_id)

    df["date"] = pd.to_datetime(
        df["timestamp"], errors="coerce"
    ).dt.strftime("%Y-%m-%d")

    grouped = (
        df.groupby(["date", "status"])
        .size()
        .unstack(fill_value=0)
        .reset_index()
    )

    return {
        "mode": "demo",
        "data_source": "simulated",
        "trends": clean_records(grouped),
    }


@app.get("/api/demo/rainfall")
def get_rainfall(site_id: str = None):
    if not RAINFALL_FILE.exists():
        raise HTTPException(status_code=404, detail="Rainfall data not found")

    df = pd.read_csv(RAINFALL_FILE)

    if site_id and "site_id" in df.columns:
        df = df[df["site_id"].astype(str) == site_id]

    return {
        "mode": "demo",
        "data_source": "simulated",
        "rainfall": clean_records(df),
    }


@app.get("/api/demo/reports.csv")
def download_report(
    site_id: str = None,
    start_date: str = None,
    end_date: str = None,
):
    df = load_readings()
    df = filter_readings(df, site_id, None, start_date, end_date)

    buffer = io.StringIO()
    df.to_csv(buffer, index=False)
    buffer.seek(0)

    return StreamingResponse(
        iter([buffer.getvalue()]),
        media_type="text/csv",
        headers={
            "Content-Disposition": 'attachment; filename="ekoneko_demo_report.csv"'
        },
    )


@app.post("/api/demo/analyze/{reading_id}")
def analyze_reading(reading_id: str):
    df = load_readings()
    result = df[df["reading_id"].astype(str) == reading_id]

    if result.empty:
        raise HTTPException(status_code=404, detail="Reading not found")

    return {
        "mode": "demo",
        "data_source": "simulated",
        "analysis_type": "stored_demo_record_lookup",
        "message": "This returns an existing simulated dataset record. It does not run a new ML prediction or perform a live sensor capture.",
        "reading": clean_records(result)[0],
    }
