import FaqsContent from "@/src/component/FaqsContent";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "FAQs",
};

const FaqsPage = () => {
  return <FaqsContent />;
};

export default FaqsPage;
