
import React from "react";
import { MapPin, Users, CheckCircle2, Sparkles } from "lucide-react";

function NGO({
  name,
  distance,
  people,
  initials,
  score,
  compatibility,
  capacity,
  selected = false
}) {
  return (
    <div className={`ngo-row ${selected ? "selected" : ""}`}>
      <div className="ngo-avatar">{initials}</div>

      <div className="ngo-info">
        <strong>{name}</strong>
        <span>{people}</span>

        {compatibility && (
          <small>
            <CheckCircle2 size={12} />
            {compatibility}
          </small>
        )}

        {capacity && (
          <small>
            <Users size={12} />
            {capacity}
          </small>
        )}
      </div>

      <div className="ngo-distance">
        <MapPin size={12} />
        {distance}
      </div>

      {score !== undefined && (
        <div className="ngo-match-score">
          <Sparkles size={13} />
          <strong>{score}%</strong>
          <small>Match</small>
        </div>
      )}
    </div>
  );
}

export default NGO;
