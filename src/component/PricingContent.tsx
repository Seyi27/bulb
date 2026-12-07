import React from "react";
import NewsLetterBanner from "./NewsLetterBanner";
import PricingSection from "./PricingSection";
import CommissionSection from "./CommissionSection";

const PricingContent = () => {
  return (
    <div>
      <PricingSection />
      <CommissionSection />
      <NewsLetterBanner />
    </div>
  );
};

export default PricingContent;
