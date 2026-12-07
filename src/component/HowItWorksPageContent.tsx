import React from "react";
import WalletSection from "./WalletSection";
import StepsTimeline from "./StepsTimeline";
import ProcessHeader from "./ProcessHeader";

const HowItWorksPageContent = () => {
  return (
    <div>
      <ProcessHeader />
      <StepsTimeline />
      <WalletSection />
    </div>
  );
};

export default HowItWorksPageContent;
