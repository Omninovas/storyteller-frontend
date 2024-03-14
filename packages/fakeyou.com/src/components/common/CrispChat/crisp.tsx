import { Crisp } from "crisp-sdk-web";
import { useEffect } from "react";
import { SessionSubscriptionsWrapper } from "@storyteller/components/src/session/SessionSubscriptionsWrapper";

export default function CrispChat() {
  useEffect(() => {
    const checkUserAndLoadChat = async () => {
      const sessionSubscriptionsWrapper = await SessionSubscriptionsWrapper.lookupActiveSubscriptions();
      const userPlan = sessionSubscriptionsWrapper.getActiveProductSlug();
      if (userPlan) {
        Crisp.configure("4f5fcd38-e7e9-491b-92cc-524cdea98b0b", {
          autoload: false
        });
        Crisp.load();
      }
    };
    checkUserAndLoadChat();
  }, []);

  return null; // This component does not render anything
}