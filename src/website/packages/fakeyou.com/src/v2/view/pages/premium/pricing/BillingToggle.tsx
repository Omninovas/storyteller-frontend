import React from "react";
import { BillingCadence } from "@storyteller/components/src/api/premium/ArtCraftBilling";
import { PROMO_PCT } from "./ArtCraftPlans";

interface BillingToggleProps {
  cadence: BillingCadence;
  onChange: (cadence: BillingCadence) => void;
}

const CADENCES: { id: BillingCadence; label: string }[] = [
  { id: "yearly", label: "Yearly" },
  { id: "monthly", label: "Monthly" },
];

export default function BillingToggle({ cadence, onChange }: BillingToggleProps) {
  return (
    <div className="acp-toggle-wrap">
      <div className="acp-toggle">
        {CADENCES.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className={cadence === id ? "active" : undefined}
            onClick={() => onChange(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <span className="acp-toggle-badge">-{PROMO_PCT}%</span>
    </div>
  );
}
