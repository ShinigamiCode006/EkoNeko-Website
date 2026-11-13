
from pathlib import Path
import json

import joblib
import numpy as np
import torch
import torch.nn as nn

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel


# --------------------------------------------------
# 1. Load the trained model files
# --------------------------------------------------

BASE_DIR = Path(__file__).resolve().parent
ARTIFACT_DIR = BASE_DIR / "artifacts"

with open(ARTIFACT_DIR / "model_metadata.json", encoding="utf-8") as f:
    metadata = json.load(f)

FEATURES = metadata["input_features"]
INT_TO_CLASS = {
    int(key): value
    for key, value in metadata["int_to_class"].items()
}

if len(FEATURES) != 12:
    raise RuntimeError(
        f"Expected 12 input features, found {len(FEATURES)}"
    )

scaler = joblib.load(ARTIFACT_DIR / "standard_scaler.joblib")


# --------------------------------------------------
# 2. Define the same neural network architecture
# --------------------------------------------------

class SmallMLP(nn.Module):
    def __init__(self):
        super().__init__()

        self.network = nn.Sequential(
            nn.Linear(12, 32),
            nn.ReLU(),
            nn.Dropout(0.20),
            nn.Linear(32, 16),
            nn.ReLU(),
            nn.Dropout(0.10),
            nn.Linear(16, 3),
        )

    def forward(self, x):
        return self.network(x)


model = SmallMLP()

state_dict = torch.load(
    ARTIFACT_DIR / "small_mlp_state_dict.pth",
    map_location="cpu",
    weights_only=True,
)

model.load_state_dict(state_dict)
model.eval()


# --------------------------------------------------
# 3. Create the EkoNeko prediction API
# --------------------------------------------------

app = FastAPI(
    title="EkoNeko ML API",
    description="Raman feature classification using PyTorch",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


class PredictionRequest(BaseModel):
    features: dict[str, float]


# --------------------------------------------------
# 4. Health check
# --------------------------------------------------

@app.get("/api/health")
def health():
    return {
        "status": "ok",
        "model": metadata.get("model_name", "SmallMLP"),
    }


# --------------------------------------------------
# 5. Predict the plastic class
# --------------------------------------------------

@app.post("/api/predict")
def predict(request: PredictionRequest):
    supplied = request.features

    missing = [
        feature for feature in FEATURES
        if feature not in supplied
    ]

    extra = [
        feature for feature in supplied
        if feature not in FEATURES
    ]

    if missing:
        raise HTTPException(
            status_code=400,
            detail={
                "message": "Missing required features.",
                "missing_features": missing,
            },
        )

    if extra:
        raise HTTPException(
            status_code=400,
            detail={
                "message": "Unexpected feature names.",
                "extra_features": extra,
            },
        )

    try:
        values = np.array(
            [[float(supplied[name]) for name in FEATURES]],
            dtype=np.float32,
        )
    except (TypeError, ValueError):
        raise HTTPException(
            status_code=400,
            detail="All feature values must be numeric.",
        )

    if not np.isfinite(values).all():
        raise HTTPException(
            status_code=400,
            detail="Feature values must be finite numbers.",
        )

    try:
        scaled = scaler.transform(values)
        tensor = torch.tensor(scaled, dtype=torch.float32)

        with torch.inference_mode():
            logits = model(tensor)
            probabilities = torch.softmax(logits, dim=1)[0].tolist()

        predicted_index = int(np.argmax(probabilities))

        return {
            "predicted_class": INT_TO_CLASS[predicted_index],
            "probabilities": {
                INT_TO_CLASS[i]: round(float(probabilities[i]), 6)
                for i in range(len(probabilities))
            },
            "model": metadata.get("model_name", "SmallMLP"),
            "input_features": len(FEATURES),
        }

    except Exception as exc:
        print("Prediction error:", str(exc))
        raise HTTPException(
            status_code=500,
            detail="Prediction failed. Check the backend logs.",
        )
