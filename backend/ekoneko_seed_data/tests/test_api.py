
from pathlib import Path
import pandas as pd
import joblib

from sklearn.ensemble import RandomForestClassifier

BASE_DIR = Path(__file__).resolve().parent.parent

DATA_PATH = BASE_DIR / "ml" / "training_data.csv"
PREDICTION_PATH = (
    BASE_DIR / "ml" / "evaluation" /
    "out_of_fold_predictions.csv"
)
MODEL_PATH = (
    BASE_DIR / "ml" / "saved_models" /
    "ekoneko_demo_model.joblib"
)

df = pd.read_csv(DATA_PATH)
pred = pd.read_csv(PREDICTION_PATH)

# Join using site, timestamp and target
merged = df.merge(
    pred,
    on=["site_id", "timestamp", "microplastic_detected"],
    how="inner",
    validate="one_to_one"
)

print("\n========== EKONEKO ERROR ANALYSIS ==========")

merged["error_type"] = "Correct"

merged.loc[
    (merged["microplastic_detected"] == 0) &
    (merged["predicted"] == 1),
    "error_type"
] = "False Positive"

merged.loc[
    (merged["microplastic_detected"] == 1) &
    (merged["predicted"] == 0),
    "error_type"
] = "False Negative"

print("\nPrediction error counts:")
print(merged["error_type"].value_counts())

print("\n========== FALSE POSITIVES ==========")
print(
    merged.loc[
        merged["error_type"] == "False Positive",
        [
            "site_id", "timestamp",
            "speckle_contrast", "blur_score",
            "laser_power_mw", "capture_ok"
        ]
    ].to_string(index=False)
)

print("\n========== FALSE NEGATIVES ==========")
print(
    merged.loc[
        merged["error_type"] == "False Negative",
        [
            "site_id", "timestamp",
            "speckle_contrast", "blur_score",
            "laser_power_mw", "capture_ok"
        ]
    ].to_string(index=False)
)

# Feature importance from final fitted model
model = joblib.load(MODEL_PATH)
rf = model.named_steps["classifier"]

importance = pd.DataFrame({
    "Feature": [
        "speckle_contrast",
        "blur_score",
        "laser_power_mw",
        "capture_ok"
    ],
    "Importance": rf.feature_importances_
}).sort_values("Importance", ascending=False)

print("\n========== FEATURE IMPORTANCE ==========")
print(importance.to_string(index=False))

importance.to_csv(
    BASE_DIR / "ml" / "evaluation" /
    "feature_importance.csv",
    index=False
)

print("\nError analysis completed.")
