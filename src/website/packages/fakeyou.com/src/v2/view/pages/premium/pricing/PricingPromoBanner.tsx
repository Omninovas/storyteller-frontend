import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTag } from "@fortawesome/pro-solid-svg-icons";
import { PROMO_PCT } from "./ArtCraftPlans";

export default function PricingPromoBanner() {
  return (
    <div className="acp-banner">
      <div className="acp-banner-content">
        <span className="acp-banner-pill">
          <FontAwesomeIcon icon={faTag} />
          Limited-time offer
        </span>
        <h2 className="acp-banner-title">
          Save <span>{PROMO_PCT}%</span> on all monthly &amp; yearly plans
        </h2>
        <p className="acp-banner-sub">
          Every ArtCraft plan is discounted for a limited time - lock in the
          lowest price and start creating.
        </p>
      </div>
    </div>
  );
}
