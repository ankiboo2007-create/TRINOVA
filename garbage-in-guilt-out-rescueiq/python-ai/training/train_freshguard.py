import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report
import joblib
import os

# ==================================================
# FRESHGUARD AI - FOOD-SPECIFIC DEMONSTRATION MODEL
# Synthetic data only. NOT real food-safety data.
# ==================================================

FOOD_TYPES = {
    "cooked_rice": 0,
    "cooked_vegetables": 1,
    "dairy": 2,
    "fruits": 3,
    "bakery": 4,
    "cooked_meals": 5
}

# Illustrative demo parameters, NOT scientifically
# established shelf-life or safety limits.
time_tolerance = {
    0: 8,   # Cooked rice
    1: 10,  # Cooked vegetables
    2: 5,   # Dairy
    3: 18,  # Fruits
    4: 12,  # Bakery
    5: 9    # Cooked meals
}

# Generate synthetic examples
X = []
y = []

for food_type in range(6):
    for hours in [1, 3, 5, 8, 10, 15, 20]:
        for temperature in [4, 8, 15, 20, 25, 30, 35]:
            for storage in [0, 1]:

                # Illustrative risk score used only to
                # create synthetic demonstration labels.
                time_score = hours / time_tolerance[food_type]

                if storage == 1:
                    temperature_score = max(
                        0, temperature - 5
                    ) / 25
                else:
                    temperature_score = max(
                        0, temperature - 10
                    ) / 20

                storage_score = 0 if storage == 1 else 0.5

                risk_score = (
                    time_score
                    + temperature_score
                    + storage_score
                )

                if risk_score < 0.8:
                    label = 0
                elif risk_score < 1.5:
                    label = 1
                else:
                    label = 2

                X.append([
                    hours,
                    temperature,
                    storage,
                    food_type
                ])

                y.append(label)

X = np.array(X)
y = np.array(y)

# Split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.25,
    random_state=42,
    stratify=y
)

# Train Random Forest
model = RandomForestClassifier(
    n_estimators=150,
    random_state=42,
    class_weight="balanced"
)

model.fit(X_train, y_train)

# Evaluate demonstration model
predictions = model.predict(X_test)

print("FreshGuard AI training completed!")
print("Synthetic test accuracy:", accuracy_score(y_test, predictions))

print("\nClassification Report:")
print(
    classification_report(
        y_test,
        predictions,
        zero_division=0
    )
)

# Save model
os.makedirs("python-ai/models", exist_ok=True)

joblib.dump(
    {
        "model": model,
        "food_types": FOOD_TYPES
    },
    "python-ai/models/freshguard_model.pkl"
)

print("\nFood-specific model saved successfully!")

# Test prediction
sample = np.array([[3, 5, 1, FOOD_TYPES["cooked_rice"]]])

result = model.predict(sample)[0]

labels = {
    0: "Lower quality concern",
    1: "Needs inspection",
    2: "Higher quality concern"
}

print("\nSample food: Cooked rice")
print("Sample prediction:", labels[int(result)])