
import React, { useMemo, useState } from "react";
import {
  Utensils,
  Clock3,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Users,
  MapPin,
  X,
  HandHeart
} from "lucide-react";

import PageHeading from "../components/PageHeading";
import NGO from "../components/NGO";

// Illustrative NGO directory. Replace with verified data later.
const ngoPartners = [
  {
    id: 1,
    name: "Helping Hands Foundation",
    distance: 1.8,
    capacity: 150,
    people: "Serving 120 people daily",
    initials: "HH",
    categories: ["Prepared meal", "Bakery", "Fresh produce"]
  },
  {
    id: 2,
    name: "Annapurna Community Kitchen",
    distance: 2.6,
    capacity: 100,
    people: "Serving 85 people daily",
    initials: "AK",
    categories: ["Prepared meal", "Fresh produce"]
  },
  {
    id: 3,
    name: "Hope Shelter Network",
    distance: 4.2,
    capacity: 80,
    people: "Serving 60 people daily",
    initials: "HS",
    categories: ["Bakery", "Fresh produce"]
  }
];

function getQuantity(value) {
  const match = String(value || "").match(/\d+/);
  return match ? Number(match[0]) : 0;
}

function categoryMatch(foodCategory, ngoCategories) {
  const category = (foodCategory || "").toLowerCase();

  return ngoCategories.some(
    item => item.toLowerCase() === category
  );
}

function calculateMatch(food, ngo) {
  const categoryCompatible = categoryMatch(
    food.category,
    ngo.categories
  );

  const quantity = getQuantity(food.quantity);

  const capacityScore =
    quantity === 0
      ? 50
      : quantity <= ngo.capacity
      ? 100
      : Math.max(
          0,
          Math.round((ngo.capacity / quantity) * 100)
        );

  const distanceScore = Math.max(
    0,
    100 - ngo.distance * 10
  );

  const expiry = (food.expiry || "").toLowerCase();

  const urgencyScore = expiry.includes("today")
    ? 100
    : expiry.includes("tomorrow")
    ? 75
    : 50;

  const categoryScore = categoryCompatible ? 100 : 0;

  const score = Math.round(
    categoryScore * 0.4 +
    capacityScore * 0.3 +
    distanceScore * 0.2 +
    urgencyScore * 0.1
  );

  return {
    score,
    categoryCompatible,
    capacityScore,
    distanceScore,
    urgencyScore
  };
}

function Matching({ food = [], updateStatus }) {
  const [selectedFoodId, setSelectedFoodId] = useState("");
  const [selectedNGOId, setSelectedNGOId] = useState(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [completedMatch, setCompletedMatch] = useState(null);

  const available = useMemo(
    () => food.filter(item => item.status === "Available"),
    [food]
  );

  const selectedFood =
    available.find(
      item => String(item.id) === String(selectedFoodId)
    ) || available[0];

  const rankedNGOs = useMemo(() => {
    if (!selectedFood) return [];

    return ngoPartners
      .map(ngo => ({
        ...ngo,
        ...calculateMatch(selectedFood, ngo)
      }))
      .sort((a, b) => b.score - a.score);
  }, [selectedFood]);

  const selectedNGO = rankedNGOs.find(
    ngo => ngo.id === selectedNGOId
  );

  const bestMatch = rankedNGOs[0];

  function chooseFood(id) {
    setSelectedFoodId(id);
    setSelectedNGOId(null);
    setShowConfirmation(false);
    setCompletedMatch(null);
  }

  function chooseNGO(id) {
    setSelectedNGOId(id);
    setShowConfirmation(false);
  }

  function openConfirmation() {
    if (!selectedFood || !selectedNGO) return;
    setShowConfirmation(true);
  }

  function confirmMatch() {
    if (!selectedFood || !selectedNGO) return;

    // Update the existing donation status only after confirmation.
   updateStatus?.(
  selectedFood.id,
  "Reserved",
  selectedNGO.name
);

    setCompletedMatch({
      foodName: selectedFood.name,
      ngoName: selectedNGO.name
    });

    setShowConfirmation(false);
    setSelectedFoodId("");
    setSelectedNGOId(null);
  }

  return (
    <>
      <PageHeading
        eyebrow="HYPERLOCAL REDISTRIBUTION"
        title="Smart NGO Matching"
        description="Find suitable community partners for available surplus food using an explainable matching score."
      />

      {completedMatch && (
        <div className="match-success">
          <CheckCircle2 size={20} />
          <div>
            <strong>NGO match confirmed successfully!</strong>
            <span>
              {completedMatch.foodName} has been reserved
              for coordination with {completedMatch.ngoName}.
            </span>
          </div>
          <button
            onClick={() => setCompletedMatch(null)}
            aria-label="Dismiss confirmation"
          >
            <X size={16} />
          </button>
        </div>
      )}

      <div className="matching-layout">
        <section className="panel match-list">
          <div className="panel-heading">
            <div>
              <h3>Available food</h3>
              <p>{available.length} listings ready for matching</p>
            </div>

            <span className="live-label">
              <span />
              LIVE LISTINGS
            </span>
          </div>

          {available.length === 0 ? (
            <div className="empty-state">
              No available listings at the moment.
              Add a donation to start matching.
            </div>
          ) : (
            available.map(item => (
              <button
                type="button"
                className={`match-food ${
                  String(selectedFood?.id) === String(item.id)
                    ? "selected"
                    : ""
                }`}
                key={item.id}
                onClick={() => chooseFood(item.id)}
                style={{
                  width: "100%",
                  textAlign: "left",
                  cursor: "pointer"
                }}
              >
                <div className="food-thumb">
                  <Utensils size={18} />
                </div>

                <div className="match-food-info">
                  <strong>{item.name}</strong>
                  <span>{item.donor} · {item.quantity}</span>
                  <small>
                    <Clock3 size={12} />
                    {item.expiry}
                  </small>
                </div>

                <ArrowRight size={16} />
              </button>
            ))
          )}
        </section>

        <section className="panel ngo-panel">
          <div className="panel-heading">
            <div>
              <h3>Recommended NGO partners</h3>
              <p>
                {selectedFood
                  ? `Matches for ${selectedFood.name}`
                  : "Select an available donation"}
              </p>
            </div>

            <Sparkles size={18} />
          </div>

          {!selectedFood ? (
            <div className="empty-state">
              Select an available donation to see matching partners.
            </div>
          ) : (
            <>
              <div className="match-summary">
                <strong>{selectedFood.name}</strong>
                <span>
                  {selectedFood.category} · {selectedFood.quantity}
                </span>
              </div>

              {bestMatch && (
                <div className="best-match-banner">
                  <Sparkles size={18} />
                  <div>
                    <strong>Top suggested match</strong>
                    <span>
                      {bestMatch.name} · {bestMatch.score}% demo match
                    </span>
                  </div>
                </div>
              )}

              {rankedNGOs.map((ngo, index) => (
                <div className="ngo-match-card" key={ngo.id}>
                  <NGO
                    name={ngo.name}
                    distance={`${ngo.distance.toFixed(1)} km`}
                    people={ngo.people}
                    initials={ngo.initials}
                    score={ngo.score}
                    compatibility={
                      ngo.categoryCompatible
                        ? "Category compatible"
                        : "Category not listed"
                    }
                    capacity={
                      ngo.capacityScore === 100
                        ? "Quantity fits sample capacity"
                        : "Quantity exceeds sample capacity"
                    }
                    selected={selectedNGOId === ngo.id}
                  />

                  <div className="match-score-details">
                    <span>
                      Category: {ngo.categoryCompatible ? "Compatible" : "Not compatible"}
                    </span>
                    <span>Capacity fit: {ngo.capacityScore}%</span>
                    <span>Distance score: {Math.round(ngo.distanceScore)}%</span>
                  </div>

                  <button
                    type="button"
                    className={
                      selectedNGOId === ngo.id
                        ? "secondary-button full-button"
                        : "small-button"
                    }
                    onClick={() => chooseNGO(ngo.id)}
                  >
                    {selectedNGOId === ngo.id
                      ? "NGO selected"
                      : "Select this NGO"}
                    {selectedNGOId === ngo.id && (
                      <CheckCircle2 size={15} />
                    )}
                  </button>
                </div>
              ))}

              <div className="match-action-area">
                <p>
                  <AlertTriangle size={15} />
                  Partner information and matching scores are
                  illustrative. Verify actual availability and
                  handling details before confirming.
                </p>

                <button
                  className="primary-button full-button"
                  onClick={openConfirmation}
                  disabled={!selectedNGO}
                >
                  <HandHeart size={17} />
                  Review and confirm NGO match
                </button>
              </div>
            </>
          )}
        </section>
      </div>

      {showConfirmation && selectedFood && selectedNGO && (
        <div className="match-confirm-overlay">
          <div className="match-confirm-panel">
            <div className="panel-heading">
              <div>
                <h3>Confirm NGO match</h3>
                <p>Review the details before reserving the donation.</p>
              </div>

              <button
                className="secondary-button"
                onClick={() => setShowConfirmation(false)}
                aria-label="Close confirmation"
              >
                <X size={17} />
              </button>
            </div>

            <div className="confirm-detail">
              <Utensils size={18} />
              <div>
                <small>FOOD DONATION</small>
                <strong>{selectedFood.name}</strong>
                <span>{selectedFood.quantity} · {selectedFood.category}</span>
              </div>
            </div>

            <div className="confirm-detail">
              <Users size={18} />
              <div>
                <small>SELECTED NGO</small>
                <strong>{selectedNGO.name}</strong>
                <span>
                  {selectedNGO.distance.toFixed(1)} km ·
                  {" "}{selectedNGO.score}% demonstration match
                </span>
              </div>
            </div>

            <div className="confirm-warning">
              <AlertTriangle size={16} />
              Confirm only after checking recipient availability,
              quantity and collection arrangements.
            </div>

            <div className="confirm-actions">
              <button
                className="secondary-button"
                onClick={() => setShowConfirmation(false)}
              >
                Go back
              </button>

              <button
                className="primary-button"
                onClick={confirmMatch}
              >
                <CheckCircle2 size={16} />
                Confirm match
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="info-strip">
        <Sparkles size={19} />
        <div>
          <strong>How Smart Matching works</strong>
          <span>
            Category compatibility contributes 40%, quantity fit 30%,
            distance 20% and expiry urgency 10%. These are prototype
            weights, not validated measures of recipient suitability.
          </span>
        </div>
      </div>
    </>
  );
}

export default Matching;
