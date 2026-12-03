
import React, { useState } from "react";
import {
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Clock,
  Thermometer,
  Snowflake,
  Activity,
  Brain,
} from "lucide-react";

import PageHeading from "../components/PageHeading";

function Prediction() {
  // ==========================================
  // SURPLUS PREDICTION
  // ==========================================

  const [meals, setMeals] = useState("120");
  const [day, setDay] = useState("Friday");
  const [type, setType] = useState("Regular day");
  const [result, setResult] = useState(false);

  const predicted = Math.max(
    0,
    Math.round(Number(meals || 0) * 0.14)
  );

  // ==========================================
  // FRESHGUARD AI STATE
  // ==========================================

  const [hours, setHours] = useState("3");
  const [temperature, setTemperature] = useState("5");
  const [storage, setStorage] = useState("1");
  const [foodType, setFoodType] = useState("cooked_rice");

  const [freshguardResult, setFreshguardResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ==========================================
  // FRESHGUARD API
  // ==========================================

  const handleFreshGuardPrediction = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setFreshguardResult(null);

    try {
      const response = await fetch(
        "http://localhost:5000/api/ai/freshness",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            hours_since_preparation: Number(hours),
            temperature_c: Number(temperature),
            storage_condition: Number(storage),
            food_type: foodType,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "FreshGuard prediction failed."
        );
      }

      setFreshguardResult(data);

    } catch (err) {
      console.error("FreshGuard error:", err);

      setError(
        err.message ||
          "Unable to connect to FreshGuard AI. Check whether both servers are running."
      );

    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // RESET
  // ==========================================

  const resetFreshGuard = () => {
    setFreshguardResult(null);
    setError("");
    setHours("3");
    setTemperature("5");
    setStorage("1");
    setFoodType("cooked_rice");
  };

  // ==========================================
  // RESULT STYLING
  // ==========================================

  const getResultClass = (prediction) => {
    if (prediction === 0) return "freshguard-low";
    if (prediction === 1) return "freshguard-medium";
    return "freshguard-high";
  };

  // ==========================================
  // PROBABILITY DATA
  // ==========================================

  const probabilityClasses = [
    { id: "0", label: "Lower quality concern" },
    { id: "1", label: "Needs inspection" },
    { id: "2", label: "Higher quality concern" },
  ];

  const getProbability = (classId) => {
    const value =
      freshguardResult?.class_probabilities?.[classId];

    const number = Number(value);

    return Number.isFinite(number)
      ? Math.min(100, Math.max(0, number))
      : 0;
  };

  const modelScore = Math.min(
    100,
    Math.max(
      0,
      Number(freshguardResult?.model_score_percent) || 0
    )
  );

  const inputSummary = freshguardResult?.input_summary;

  const storageLabel =
    Number(inputSummary?.storage_condition ?? storage) === 1
      ? "Refrigerated / proper storage"
      : "Room temperature / other storage";

  return (
    <>
      <PageHeading
        eyebrow="AI INTELLIGENCE"
        title="Surplus prediction"
        description="Estimate potential surplus and explore food quality indicators using AI."
      />

      {/* ======================================
          SURPLUS PREDICTION
      ====================================== */}

      <div className="prediction-grid">

        <section className="panel prediction-form">

          <div className="panel-heading">
            <div>
              <h3>Forecast inputs</h3>
              <p>Enter sample kitchen information</p>
            </div>

            <span className="ai-chip">
              <Sparkles size={14} /> AI DEMO
            </span>
          </div>

          <label>
            Meals planned
            <input
              type="number"
              min="0"
              value={meals}
              onChange={(e) => {
                setMeals(e.target.value);
                setResult(false);
              }}
            />
          </label>

          <label>
            Day of week
            <select
              value={day}
              onChange={(e) => {
                setDay(e.target.value);
                setResult(false);
              }}
            >
              {[
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ].map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </label>

          <label>
            Day type
            <select
              value={type}
              onChange={(e) => {
                setType(e.target.value);
                setResult(false);
              }}
            >
              <option>Regular day</option>
              <option>Weekend</option>
              <option>College event</option>
              <option>Holiday</option>
            </select>
          </label>

          <button
            className="primary-button full-button"
            onClick={() => setResult(true)}
          >
            <Sparkles size={17} />
            Generate prediction
          </button>

          <p className="muted tiny">
            Illustrative rule-based estimate for the hackathon UI.
            Not a trained ML model.
          </p>

        </section>

        <section className="panel prediction-result">

          <div className="result-top">
            <span className="eyebrow">
              PREDICTED SURPLUS
            </span>

            <span className="result-status">
              <span /> READY
            </span>
          </div>

          {result ? (
            <>
              <div className="prediction-number">
                {predicted}
                <small> meals</small>
              </div>

              <p className="result-caption">
                Estimated potential surplus for {day} (
                {type.toLowerCase()}).
              </p>

              <div className="prediction-meter">
                <span
                  style={{
                    width: `${
                      Math.min(
                        100,
                        (predicted / Math.max(1, Number(meals))) * 100
                      )
                    }%`,
                  }}
                />
              </div>

              <div className="result-detail">
                <span>Planned meals</span>
                <strong>{meals}</strong>
              </div>

              <div className="result-detail">
                <span>Estimated surplus rate</span>
                <strong>14%</strong>
              </div>

              <button
                className="secondary-button full-button"
                onClick={() => setResult(false)}
              >
                Reset forecast
              </button>
            </>
          ) : (
            <div className="empty-prediction">
              <div>
                <Sparkles size={27} />
              </div>

              <h3>Your forecast will appear here</h3>

              <p>
                Enter the kitchen details and generate a sample prediction.
              </p>
            </div>
          )}

        </section>

      </div>

      {/* ======================================
          FRESHGUARD AI
      ====================================== */}

      <section className="panel freshguard-panel">

        <div className="panel-heading">
          <div>
            <span className="eyebrow">FRESHGUARD AI</span>
            <h3>Food quality intelligence</h3>
            <p>
              Submit storage details to receive an experimental ML prediction.
            </p>
          </div>

          <span className="ai-chip">
            <Sparkles size={14} />
            ML POWERED
          </span>
        </div>

        {/* INPUT FORM */}

        <form onSubmit={handleFreshGuardPrediction}>

          <div className="prediction-grid freshguard-input-grid">

            <label>
              Hours since preparation
              <input
                type="number"
                min="0"
                max="168"
                step="0.5"
                required
                value={hours}
                onChange={(e) => setHours(e.target.value)}
              />
            </label>

            <label>
              Storage temperature (°C)
              <input
                type="number"
                min="-30"
                max="60"
                step="0.5"
                required
                value={temperature}
                onChange={(e) => setTemperature(e.target.value)}
              />
            </label>

            <label>
              Storage condition
              <select
                value={storage}
                onChange={(e) => setStorage(e.target.value)}
              >
                <option value="1">
                  Refrigerated / proper storage
                </option>
                <option value="0">
                  Room temperature / other storage
                </option>
              </select>
            </label>

            <label>
              Food category
              <select
                value={foodType}
                onChange={(e) => setFoodType(e.target.value)}
              >
                <option value="cooked_rice">Cooked rice</option>
                <option value="cooked_vegetables">Cooked vegetables</option>
                <option value="dairy">Dairy products</option>
                <option value="fruits">Fruits</option>
                <option value="bakery">Bakery items</option>
                <option value="cooked_meals">Cooked meals</option>
              </select>
            </label>

          </div>

          <button
            type="submit"
            className="primary-button full-button"
            disabled={loading}
          >
            {loading ? (
              <>
                <RefreshCw size={17} />
                Analysing...
              </>
            ) : (
              <>
                <Sparkles size={17} />
                Run FreshGuard AI
              </>
            )}
          </button>

        </form>

        {/* ERROR */}

        {error && (
          <div className="freshguard-message freshguard-error">
            <AlertTriangle size={18} />
            <span>{error}</span>
          </div>
        )}

        {/* ======================================
            RESULT DASHBOARD
        ====================================== */}

        {freshguardResult && (
          <div className="freshguard-output">

            <div className="result-top">
              <span className="eyebrow">
                MODEL ANALYSIS REPORT
              </span>

              <span className="result-status">
                <span /> COMPLETE
              </span>
            </div>

            {/* MAIN PREDICTION */}

            <div
              className={`freshguard-category ${getResultClass(
                Number(freshguardResult.prediction)
              )}`}
              style={{
                padding: "22px",
                borderRadius: "14px",
                marginTop: "18px",
              }}
            >

              {Number(freshguardResult.prediction) === 0 ? (
                <CheckCircle2 size={28} />
              ) : (
                <AlertTriangle size={28} />
              )}

              <div>
                <span className="eyebrow">
                  PREDICTED CATEGORY
                </span>

                <h2 style={{ margin: "7px 0" }}>
                  {freshguardResult.category}
                </h2>

                <p>
                  Prediction class: {freshguardResult.prediction}
                </p>

                <p>
                  Food:{" "}
                  {freshguardResult.food_type.replaceAll("_", " ")}
                </p>
              </div>

            </div>

            {/* MODEL PROBABILITY */}

            <div
              className="panel"
              style={{ marginTop: "20px", padding: "22px" }}
            >

              <div className="panel-heading">
                <div>
                  <span className="eyebrow">
                    MODEL PROBABILITY
                  </span>

                  <h3>Prediction score</h3>

                  <p>
                    Probability estimate for the predicted class
                  </p>
                </div>

                <Brain size={25} />
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "20px",
                  flexWrap: "wrap",
                  marginTop: "20px",
                }}
              >

                <div>
                  <div
                    style={{
                      fontSize: "clamp(36px, 6vw, 56px)",
                      fontWeight: "800",
                      lineHeight: "1.1",
                    }}
                  >
                    {modelScore.toFixed(2)}%
                  </div>

                  <p className="muted tiny">
                    Model probability estimate
                  </p>
                </div>

                {/* CIRCULAR PROBABILITY INDICATOR */}

                <div
                  style={{
                    width: "110px",
                    height: "110px",
                    borderRadius: "50%",
                    background: `conic-gradient(#16a34a ${modelScore}%, #e5e7eb 0%)`,
                    display: "grid",
                    placeItems: "center",
                    flexShrink: 0,
                  }}
                >

                  <div
                    style={{
                      width: "88px",
                      height: "88px",
                      borderRadius: "50%",
                      background: "var(--panel-bg, #ffffff)",
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    <Activity size={27} />
                  </div>

                </div>

              </div>

            </div>

            {/* PROBABILITY BREAKDOWN */}

            <div
              className="panel"
              style={{ marginTop: "16px", padding: "22px" }}
            >

              <div className="panel-heading">
                <div>
                  <span className="eyebrow">
                    CLASS DISTRIBUTION
                  </span>

                  <h3>Probability breakdown</h3>

                  <p>
                    Model estimates across all three output classes
                  </p>
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gap: "20px",
                  marginTop: "22px",
                }}
              >

                {probabilityClasses.map((item) => {

                  const probability = getProbability(item.id);

                  const isPredicted =
                    Number(freshguardResult.prediction) ===
                    Number(item.id);

                  return (
                    <div key={item.id}>

                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          gap: "12px",
                          marginBottom: "9px",
                          flexWrap: "wrap",
                        }}
                      >

                        <strong>
                          {item.label}

                          {isPredicted && (
                            <span
                              style={{
                                marginLeft: "8px",
                                fontSize: "11px",
                                color: "#16a34a",
                              }}
                            >
                              PREDICTED
                            </span>
                          )}
                        </strong>

                        <strong>
                          {probability.toFixed(2)}%
                        </strong>

                      </div>

                      <div
                        style={{
                          width: "100%",
                          height: "10px",
                          background: "var(--border-color, #e5e7eb)",
                          borderRadius: "20px",
                          overflow: "hidden",
                        }}
                      >

                        <div
                          style={{
                            width: `${probability}%`,
                            height: "100%",
                            background: isPredicted
                              ? "#16a34a"
                              : "#64748b",
                            borderRadius: "20px",
                            transition: "width 0.7s ease",
                          }}
                        />

                      </div>

                    </div>
                  );
                })}

              </div>

            </div>

            {/* INPUT ANALYSIS */}

            <div
              className="panel"
              style={{ marginTop: "16px", padding: "22px" }}
            >

              <div className="panel-heading">
                <div>
                  <span className="eyebrow">
                    INPUT ANALYSIS
                  </span>

                  <h3>Food storage details</h3>

                  <p>
                    Information submitted to the ML model
                  </p>
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(180px, 1fr))",
                  gap: "14px",
                  marginTop: "20px",
                }}
              >

                <div className="result-detail">
                  <Clock size={18} />
                  <div>
                    <span>Preparation time</span>
                    <strong>
                      {inputSummary?.hours_since_preparation ?? hours} hours
                    </strong>
                  </div>
                </div>

                <div className="result-detail">
                  <Thermometer size={18} />
                  <div>
                    <span>Temperature</span>
                    <strong>
                      {inputSummary?.temperature_c ?? temperature}°C
                    </strong>
                  </div>
                </div>

                <div className="result-detail">
                  <Snowflake size={18} />
                  <div>
                    <span>Storage condition</span>
                    <strong>{storageLabel}</strong>
                  </div>
                </div>

                <div className="result-detail">
                  <Sparkles size={18} />
                  <div>
                    <span>Food category</span>
                    <strong>
                      {freshguardResult.food_type.replaceAll("_", " ")}
                    </strong>
                  </div>
                </div>

              </div>

            </div>

            {/* DISCLAIMER */}

           

            {/* RESET */}

            <button
              type="button"
              className="secondary-button full-button"
              style={{ marginTop: "18px" }}
              onClick={resetFreshGuard}
            >
              <RefreshCw size={16} />
              Run another prediction
            </button>

          </div>
        )}

        {/* EMPTY STATE */}

        {!freshguardResult && !error && (
          <div className="empty-prediction freshguard-empty">
            <div>
              <Sparkles size={27} />
            </div>

            <h3>FreshGuard is ready</h3>

            <p>
              Enter the food storage details above to see the
              model's experimental output.
            </p>
          </div>
        )}

        <p className="muted tiny">
          Demo limitation: this model uses synthetic training data.
          Its output is not a food safety assessment and must not be
          used to decide whether food is safe to eat.
        </p>

      </section>
    </>
  );
}

export default Prediction;
