
import React, { useMemo, useState, useEffect } from "react";
import {
  BrainCircuit, Clock3, MapPin, Utensils, ShieldCheck, ArrowRight,
  Sparkles, AlertTriangle, CheckCircle2, Leaf, Target, RefreshCw,
  ClipboardCheck, PackageCheck, Users, Truck
} from "lucide-react";
import PageHeading from "../components/PageHeading";

// Transparent, rule-based demonstration scoring.
// This is not a trained AI model or a food-safety assessment.
function getUrgency(item) {
  let score = 25;

  const expiry = (item.expiry || "").toLowerCase();
  const category = (item.category || "").toLowerCase();
  const status = (item.status || "").toLowerCase();

  if (expiry.includes("today")) score += 40;
  else if (expiry.includes("tomorrow")) score += 22;
  else score += 8;

  if (/prepared|meal/.test(category)) score += 15;

  if (status === "available") score += 15;
  if (status === "reserved") score -= 15;

  score = Math.max(0, Math.min(100, score));

  const level =
    score >= 75 ? "Urgent" :
    score >= 55 ? "Soon" :
    "Standard";

  return { score, level };
}

// Illustrative partner directory.
// Replace with verified backend data before real-world use.
const partners = [
  {
    name: "Helping Hands Foundation",
    distance: 1.8,
    capacity: "Good capacity",
    focus: "Prepared meals & essentials"
  },
  {
    name: "Annapurna Community Kitchen",
    distance: 2.6,
    capacity: "Moderate capacity",
    focus: "Prepared meals"
  },
  {
    name: "Hope Shelter Network",
    distance: 4.2,
    capacity: "Limited capacity",
    focus: "Packaged food & produce"
  }
];

// Generate an explainable operational recommendation.
function getRecommendation(item, urgency) {
  const status = (item.status || "").toLowerCase();
  const category = (item.category || "").toLowerCase();

  if (status === "reserved") {
    return {
      title: "Coordinate the reserved donation",
      description:
        "This listing is already reserved. Contact the assigned recipient and confirm the pickup arrangement.",
      action: "Coordinate pickup",
      steps: [
        "Confirm recipient availability.",
        "Verify the collection time.",
        "Update the donation record after handover."
      ],
      icon: Truck
    };
  }

  if (status !== "available") {
    return {
      title: "Review donation status",
      description:
        "This listing is not currently available for allocation. Review its status before taking further action.",
      action: "Review listing",
      steps: [
        "Check the current donation status.",
        "Confirm the donor's latest information.",
        "Update the listing if required."
      ],
      icon: ClipboardCheck
    };
  }

  if (urgency.level === "Urgent") {
    return {
      title: "Prioritize immediate coordination",
      description:
        "This listing has a high demonstration priority score. Verify its details and contact a suitable recipient promptly.",
      action: "Start coordination",
      steps: [
        "Confirm the stated expiry and handling information.",
        "Contact a verified recipient.",
        "Agree on a collection time.",
        "Record the handover status."
      ],
      icon: AlertTriangle
    };
  }

  if (urgency.level === "Soon") {
    return {
      title: "Arrange recipient matching",
      description:
        "This listing should be reviewed soon. Shortlist a suitable recipient and confirm their availability.",
      action: "Find a recipient",
      steps: [
        "Review the quantity and food category.",
        "Check recipient requirements.",
        "Confirm collection availability."
      ],
      icon: Users
    };
  }

  if (/fruit|vegetable|produce/.test(category)) {
    return {
      title: "Plan produce redistribution",
      description:
        "This listing may be suitable for a recipient that accepts fresh produce. Confirm its condition and handling details first.",
      action: "Review recipient options",
      steps: [
        "Review the available quantity.",
        "Confirm the recipient accepts produce.",
        "Arrange collection after verification."
      ],
      icon: Leaf
    };
  }

  return {
    title: "Prepare for redistribution",
    description:
      "This listing can remain in the coordination queue while its details and recipient options are reviewed.",
    action: "Review donation",
    steps: [
      "Confirm the donor and quantity.",
      "Review the stated expiry information.",
      "Shortlist a suitable recipient."
    ],
    icon: PackageCheck
  };
}

function RescueIQ({ food = [], updateStatus, setActive }) {
  const [selectedId, setSelectedId] = useState(
    food[0]?.id ?? ""
  );

  const [showMethod, setShowMethod] = useState(false);

  const ranked = useMemo(() => {
    return food
      .map(item => ({
        ...item,
        ...getUrgency(item)
      }))
      .sort((a, b) => b.score - a.score);
  }, [food]);

  // Always use the latest ranked listing.
  const selected =
    ranked.find(
      item => String(item.id) === String(selectedId)
    ) || ranked[0];

  // Keep selection valid when donation records change.
  useEffect(() => {
    if (!ranked.length) {
      setSelectedId("");
      return;
    }

    const exists = ranked.some(
      item => String(item.id) === String(selectedId)
    );

    if (!exists) {
      setSelectedId(ranked[0].id);
    }
  }, [ranked, selectedId]);

  const selectedScore = selected
    ? getUrgency(selected)
    : null;

  const recommendation = selected
    ? getRecommendation(selected, selectedScore)
    : null;

  const RecommendationIcon = recommendation?.icon;

  const suggestedPartners = useMemo(() => {
    if (!selected) return partners;

    const category = (selected.category || "").toLowerCase();
    const prepared = /prepared|meal/.test(category);
    const produce = /fruit|vegetable|produce/.test(category);

    return [...partners].sort((a, b) => {
      function penalty(partner) {
        const focus = partner.focus.toLowerCase();

        if (prepared && !focus.includes("meal")) return 2;
        if (produce && !/produce|essentials/.test(focus)) return 2;

        return 0;
      }

      return (
        a.distance + penalty(a) -
        (b.distance + penalty(b))
      );
    });
  }, [selected]);

  const urgentCount = ranked.filter(
    item =>
      item.level === "Urgent" &&
      (item.status || "").toLowerCase() === "available"
  ).length;

  const availableCount = ranked.filter(
    item =>
      (item.status || "").toLowerCase() === "available"
  ).length;

  return (
    <>
      <PageHeading
        eyebrow="RESCUE INTELLIGENCE · DEMO ENGINE"
        title="RescueIQ"
        description="An explainable decision-support tool for prioritizing surplus food and exploring sample NGO partners."
        action={
          <button
            className="secondary-button"
            onClick={() => setShowMethod(value => !value)}
          >
            <BrainCircuit size={16} />
            How scoring works
          </button>
        }
      />

      <section className="rescueiq-hero">
        <div className="rescueiq-hero-copy">
          <span className="rescueiq-kicker">
            <Sparkles size={14} />
            SMART FOOD RESCUE ENGINE
          </span>

          <h2>
            Rescue the right food
            <br />
            <em>at the right time.</em>
          </h2>

          <p>
            RescueIQ prioritizes donation records and
            suggests practical coordination steps to
            support food redistribution.
          </p>

          <button
            className="rescueiq-hero-btn"
            onClick={() =>
              document
                .getElementById("rescue-priority-list")
                ?.scrollIntoView({
                  behavior: "smooth",
                  block: "start"
                })
            }
          >
            View priority queue
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="rescueiq-orbit-art" aria-hidden="true">
          <div className="rescueiq-ring ring-one" />
          <div className="rescueiq-ring ring-two" />

          <div className="rescueiq-core">
            <BrainCircuit size={42} />
          </div>

          <span className="rescueiq-float float-a">
            <Target size={14} />
            PRIORITIZE
          </span>

          <span className="rescueiq-float float-b">
            <Leaf size={14} />
            REDISTRIBUTE
          </span>
        </div>
      </section>

      {showMethod && (
        <div className="rescueiq-method">
          <div>
            <ShieldCheck size={19} />
          </div>

          <section>
            <strong>Transparent demonstration scoring (0–100)</strong>

            <p>
              Starts at 25 points. Expiring today adds 40,
              tomorrow adds 22, prepared meals add 15,
              available status adds 15, and reserved status
              subtracts 15. Scores are capped between 0 and 100.
            </p>

            <small>
              This is a rule-based prototype, not a trained
              AI model or a food-safety determination.
              Verify food handling and safe-until information
              before redistribution.
            </small>
          </section>
        </div>
      )}

      <div className="rescueiq-metrics">
        <div className="rescueiq-metric">
          <span className="rescueiq-metric-icon">
            <Utensils size={17} />
          </span>

          <div>
            <small>LISTINGS ANALYSED</small>
            <strong>{food.length}</strong>
            <span>Current donation records</span>
          </div>
        </div>

        <div className="rescueiq-metric">
          <span className="rescueiq-metric-icon amber">
            <AlertTriangle size={17} />
          </span>

          <div>
            <small>URGENT & AVAILABLE</small>
            <strong>{urgentCount}</strong>
            <span>Prioritize for review</span>
          </div>
        </div>

        <div className="rescueiq-metric">
          <span className="rescueiq-metric-icon blue">
            <MapPin size={17} />
          </span>

          <div>
            <small>AVAILABLE LISTINGS</small>
            <strong>{availableCount}</strong>
            <span>Ready for coordination review</span>
          </div>
        </div>
      </div>

      <div className="rescueiq-columns">
        <section
          className="panel rescueiq-queue"
          id="rescue-priority-list"
        >
          <div className="panel-heading">
            <div>
              <h3>Rescue priority queue</h3>
              <p>Highest demonstration score appears first</p>
            </div>

            <span className="rescueiq-live">
              <span />
              UPDATED FROM LISTINGS
            </span>
          </div>

          {ranked.length === 0 ? (
            <div className="empty-state">
              No food listings yet. Add a donation to start the queue.
            </div>
          ) : (
            <div className="rescueiq-list">
              {ranked.map(item => (
                <button
                  key={item.id}
                  className={`rescueiq-item ${
                    String(selected?.id) === String(item.id)
                      ? "selected"
                      : ""
                  }`}
                  onClick={() => setSelectedId(item.id)}
                >
                  <span className="rescueiq-food-icon">
                    <Utensils size={17} />
                  </span>

                  <span className="rescueiq-food-info">
                    <strong>{item.name}</strong>

                    <small>
                      {item.donor} · {item.quantity}
                    </small>

                    <small className="rescueiq-expiry">
                      <Clock3 size={12} />
                      {item.expiry || "Expiry not provided"}
                    </small>
                  </span>

                  <span className="rescueiq-score">
                    <strong>{item.score}</strong>
                    <small>/100</small>

                    <em
                      className={`urgency-${item.level.toLowerCase()}`}
                    >
                      {item.level}
                    </em>
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="panel rescueiq-detail">
          <div className="panel-heading">
            <div>
              <h3>Rescue recommendation</h3>
              <p>Action suggestions for the selected listing</p>
            </div>

            <span className="rescueiq-spark">
              <Sparkles size={17} />
            </span>
          </div>

          {!selected ? (
            <div className="empty-state">
              Add a food listing to generate a recommendation.
            </div>
          ) : (
            <>
              <div className="rescueiq-selected-food">
                <span className="rescueiq-food-icon large">
                  <Utensils size={20} />
                </span>

                <div>
                  <strong>{selected.name}</strong>
                  <small>
                    {selected.donor} · {selected.quantity}
                  </small>
                </div>
              </div>

              <div className="rescueiq-score-panel">
                <div>
                  <small>RESCUE PRIORITY SCORE</small>

                  <strong>
                    {selectedScore.score}
                    <span>/100</span>
                  </strong>

                  <em
                    className={`urgency-${selectedScore.level.toLowerCase()}`}
                  >
                    {selectedScore.level} priority
                  </em>
                </div>

                <div className="rescueiq-gauge">
                  <div
                    style={{
                      "--score": `${selectedScore.score}%`
                    }}
                  >
                    <span>{selectedScore.score}</span>
                  </div>
                </div>
              </div>

              <div className="rescueiq-reason">
                <CheckCircle2 size={16} />

                <span>
                  {selected.expiry?.toLowerCase().includes("today")
                    ? "Marked as expiring today."
                    : selected.expiry?.toLowerCase().includes("tomorrow")
                    ? "Marked as expiring tomorrow."
                    : "Review and confirm the stated expiry window."}

                  {" "}
                  Category and donation status are also included
                  in the demonstration score.
                </span>
              </div>

              {/* NEW: Smart next-action recommendation */}
              <div className="rescueiq-method">
                <div>
                  {RecommendationIcon && (
                    <RecommendationIcon size={20} />
                  )}
                </div>

                <section>
                  <strong>{recommendation.title}</strong>

                  <p>{recommendation.description}</p>

                  <small>
                    Recommended coordination steps:
                  </small>

                  <ol>
                    {recommendation.steps.map((step, index) => (
                      <li key={index}>{step}</li>
                    ))}
                  </ol>
                </section>
              </div>

              <h4 className="rescueiq-subtitle">
                Suggested NGO shortlist
              </h4>

              {suggestedPartners.slice(0, 2).map((ngo, index) => (
                <div
                  className="rescueiq-partner"
                  key={ngo.name}
                >
                  <span className="rescueiq-rank">
                    {index + 1}
                  </span>

                  <div>
                    <strong>{ngo.name}</strong>
                    <small>
                      {ngo.focus} · {ngo.capacity}
                    </small>
                  </div>

                  <b>{ngo.distance.toFixed(1)} km</b>
                </div>
              ))}

              <small className="rescueiq-disclaimer">
                NGO names, distances and capacities are sample
                data, not verified live partner information.
                Confirm availability before assigning a pickup.
              </small>

              {(selected.status || "").toLowerCase() === "available" ? (
                <button
                  className="primary-button full-button rescueiq-action"
                  onClick={() =>
                    updateStatus?.(selected.id, "Reserved")
                  }
                >
                  <CheckCircle2 size={16} />
                  Mark as reserved for coordination
                </button>
              ) : (
                <button
                  className="secondary-button full-button rescueiq-action"
                  onClick={() => setActive?.("donations")}
                >
                  <RefreshCw size={15} />
                  Review donation status
                </button>
              )}
            </>
          )}
        </section>
      </div>

      <div className="info-strip rescueiq-info">
        <BrainCircuit size={19} />

        <div>
          <strong>What makes RescueIQ different?</strong>

          <span>
            It converts donation records into an explainable
            priority queue, practical coordination steps and
            a sample partner shortlist. Verified food-safety
            checks, live NGO capacity and route optimization
            can be integrated in future versions.
          </span>
        </div>
      </div>
    </>
  );
}

export default RescueIQ;
