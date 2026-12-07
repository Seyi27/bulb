import React from "react";
import NewsLetterBanner from "./NewsLetterBanner";
import ProductsHero from "./ProductsHero";
import BillerCategories from "./BillerCategories";

const ProductsContent = () => {
  return (
    <div>
      <ProductsHero />
      <BillerCategories />
      <NewsLetterBanner />
    </div>
  );
};

export default ProductsContent;
