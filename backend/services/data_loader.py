
from pathlib import Path
import pandas as pd
import json

# Project root: EkoNeko_Backend
BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / "ekoneko_seed_data" / "ekoneko_seed_data"

CSV_PATH = DATA_DIR / "readings.csv"
JSON_PATH = DATA_DIR / "readings.json"
SITES_PATH = DATA_DIR / "sites.json"


def load_readings():
    if not CSV_PATH.exists():
        raise FileNotFoundError(f"Dataset not found: {CSV_PATH}")
    return pd.read_csv(CSV_PATH)


def load_readings_json():
    if not JSON_PATH.exists():
        raise FileNotFoundError(f"JSON file not found: {JSON_PATH}")
    with open(JSON_PATH, "r", encoding="utf-8") as file:
        return json.load(file)


def load_sites():
    if not SITES_PATH.exists():
        raise FileNotFoundError(f"Sites file not found: {SITES_PATH}")
    with open(SITES_PATH, "r", encoding="utf-8") as file:
        return json.load(file)
