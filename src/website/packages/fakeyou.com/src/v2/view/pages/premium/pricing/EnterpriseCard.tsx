import React, { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faCopy, faEnvelope } from "@fortawesome/pro-solid-svg-icons";
import { CONTACT_EMAIL, ENTERPRISE_FEATURES } from "./ArtCraftPlans";
import FeatureList from "./FeatureList";

interface EnterpriseCardProps {
  onContactOpen?: () => void;
}

export default function EnterpriseCard({ onContactOpen }: EnterpriseCardProps) {
  return (
    <div className="acp-card acp-card--enterprise">
      <div className="acp-card-head">
        <h3>Enterprise</h3>
      </div>

      <div className="acp-card-price">
        <span className="acp-price-current">Custom</span>
      </div>
      <div className="acp-card-cadence">For bespoke solutions</div>

      <ContactUsButton onOpen={onContactOpen} />

      <div className="acp-enterprise-lead">Everything in Max, plus:</div>
      <FeatureList features={ENTERPRISE_FEATURES} />
    </div>
  );
}

// "Contact Us" with a small popover offering copy-to-clipboard or a mailto
// link, so users without a configured mail client can still grab the address.
function ContactUsButton({ onOpen }: { onOpen?: () => void }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close the popover on an outside click or Escape.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleToggle = () => {
    setOpen(prev => {
      if (!prev) onOpen?.();
      return !prev;
    });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard unavailable (e.g. insecure context); silently ignore.
    }
  };

  return (
    <div ref={containerRef} className="acp-contact">
      <button
        type="button"
        className="acp-contact-trigger"
        onClick={handleToggle}
      >
        Contact Us
      </button>

      {open && (
        <div className="acp-contact-menu">
          <button type="button" onClick={handleCopy}>
            <FontAwesomeIcon icon={copied ? faCheck : faCopy} />
            {copied ? "Copied!" : "Copy email"}
          </button>
          <a href={`mailto:${CONTACT_EMAIL}`} onClick={() => setOpen(false)}>
            <FontAwesomeIcon icon={faEnvelope} />
            Email us
          </a>
        </div>
      )}
    </div>
  );
}
