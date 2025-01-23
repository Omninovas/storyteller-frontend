import React from "react";
import Button from "../Button";
import { faBan } from "@fortawesome/pro-solid-svg-icons";
import { useSession } from "hooks";

interface RemoveAdsButtonProps {
  small?: boolean;
}

export default function RemoveAdsButton({ small }: RemoveAdsButtonProps) {
  const { loggedIn, sessionSubscriptions } = useSession();

  if (loggedIn && sessionSubscriptions?.hasPaidFeatures()) {
    return null;
  }

  return (
    <Button
      iconClassName="text-red"
      variant="secondary"
      icon={faBan}
      label="Remove Ads"
      to="/pricing"
      className="border"
      small={small}
    />
  );
}
