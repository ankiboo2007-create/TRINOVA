
from fastapi import FastAPI
from pydantic import BaseModel, Field
from pathlib import Path
import numpy as np
import joblib

app = FastAPI(
    title="FreshGuard AI",
    description="Food quality demonstration ML service",
    version="3.0"
)

# Load food-specific trained model
BASE_DIR = Path(__file__).resolve().parents[1]
MODEL_PATH = BASE_DIR / "models" / "freshguard_model.pkl"

saved_data = joblib.load(MODEL_PATH)

model = saved_data["model"]
FOOD_TYPES = saved_data["food_types"]


class FoodInput(BaseModel):
    hours_since_preparation: float = Field(ge=0, le=168)
    temperature_c: float = Field(ge=-30, le=60)
    storage_condition: int = Field(ge=0, le=1)
    food_type: str


@app.get("/")
def home():
    return {
        "success": True,
        "message": "FreshGuard AI is running!"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "model_loaded": True,
        "food_categories": list(FOOD_TYPES.keys())
    }


@app.post("/predict/freshness")
def predict_freshness(food: FoodInput):

    food_type = food.food_type.lower()

    if food_type not in FOOD_TYPES:
        return {
            "success": False,
            "message": "Invalid food type",
            "available_food_types": list(FOOD_TYPES.keys())
        }

    features = np.array([[
        food.hours_since_preparation,
        food.temperature_c,
        food.storage_condition,
        FOOD_TYPES[food_type]
    ]])

    # Predict category
    prediction = int(model.predict(features)[0])

    # Get model probability estimates
    probabilities = model.predict_proba(features)[0]

    class_probabilities = {
        str(int(class_id)): round(float(probability) * 100, 2)
        for class_id, probability in zip(
            model.classes_,
            probabilities
        )
    }

    model_score = round(
        float(np.max(probabilities)) * 100,
        2
    )

    labels = {
        0: "Lower quality concern",
        1: "Needs inspection",
        2: "Higher quality concern"
    }

    return {
        "success": True,
        "prediction": prediction,
        "category": labels[prediction],
        "food_type": food_type,
        "model_score_percent": model_score,
        "class_probabilities": class_probabilities,
        "input_summary": {
            "hours_since_preparation": food.hours_since_preparation,
            "temperature_c": food.temperature_c,
            "storage_condition": food.storage_condition
        },
        "disclaimer": (
            "Experimental prediction using synthetic demo data. "
            "Model probabilities are not validated confidence scores. "
            "Not a food safety assessment."
        )
    }
