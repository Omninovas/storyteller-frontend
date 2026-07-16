import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faGem } from "@fortawesome/pro-solid-svg-icons";
import { ArtCraftPlan, planPricing } from "./ArtCraftPlans";
import FeatureList from "./FeatureList";

interface PlanCardProps {
  plan: ArtCraftPlan;
  isYearly: boolean;
  isCurrent: boolean;
  buttonText: string;
  disabled: boolean;
  processing: boolean;
  onSelect: (plan: ArtCraftPlan) => void;
}

export default function PlanCard({
  plan,
  isYearly,
  isCurrent,
  buttonText,
  disabled,
  processing,
  onSelect,
}: PlanCardProps) {
  const { current, basePrice, discountPct } = planPricing(plan, isYearly);
  const highlight = plan.highlight;

  const card = (
    <div className={`acp-card acp-card--${plan.colorScheme}`}>
      {isCurrent && <div className="acp-card-current">CURRENT</div>}

      <div className="acp-card-head">
        <h3>{plan.name}</h3>
        {discountPct > 0 && (
          <span className="acp-discount-pill">{discountPct}% OFF</span>
        )}
      </div>

      <div className="acp-card-price">
        <span className="acp-price-old">${basePrice}</span>
        <span className="acp-price-current">${current}</span>
        <span className="acp-price-period">/month</span>
      </div>
      <div className="acp-card-cadence">
        {isYearly ? "Billed yearly" : "Billed monthly"}
      </div>

      <button
        type="button"
        className={`acp-card-btn${isCurrent ? " acp-card-btn--current" : ""}${
          highlight && !isCurrent ? " acp-card-btn--solid" : ""
        }`}
        onClick={() => onSelect(plan)}
        disabled={isCurrent || disabled || processing}
      >
        {processing ? (
          <>
            <span className="acp-spinner" />
            Processing...
          </>
        ) : (
          buttonText
        )}
      </button>

      <FeatureList features={plan.features} highlighted={!!highlight} />
    </div>
  );

  if (!highlight) {
    return card;
  }

  // Highlighted plans keep the same footprint; the solid label tab sits above
  // the card (out of flow) and tucks behind the card top so it reads as one
  // continuous frame with the card.
  return (
    <div className={`acp-frame acp-frame--${plan.colorScheme}`}>
      <div className="acp-frame-tab">
        <FontAwesomeIcon icon={highlight === "popular" ? faStar : faGem} />
        {highlight === "popular" ? "Most Popular" : "Best Value"}
      </div>
      {card}
    </div>
  );
}
