import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/pro-solid-svg-icons";

interface FeatureListProps {
  features: string[];
  highlighted?: boolean;
}

export default function FeatureList({ features, highlighted }: FeatureListProps) {
  return (
    <ul className={`acp-features${highlighted ? " acp-features--highlighted" : ""}`}>
      {features.map(text => (
        <li key={text}>
          <span className="acp-feature-check">
            <FontAwesomeIcon icon={faCheck} />
          </span>
          <span className="acp-feature-text">{text}</span>
        </li>
      ))}
    </ul>
  );
}
