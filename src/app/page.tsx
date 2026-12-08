import Image from "next/image";
import NewsLetterBanner from "../component/NewsLetterBanner";
import CtaBanner from "../component/CtaBanner";
import SupportSection from "../component/SupportSection";
import BillHero from "../component/BillHero";
import BillsSection from "../component/BillsSection";
import BulbApiFeatures from "../component/BulbApiFeatures";
import BillHighlights from "../component/BillHighlights";
import PartnersMarquee from "../component/PartnersMarquee";
import DashboardShowcase from "../component/DashboardShowcase";
import FitsInTabs from "../component/FitsInTabs";
import Hero from "../assets/Hero";

export default function Home() {
  return (
    <div>
      <Hero />
      <DashboardShowcase />
      {/* <PartnersMarquee /> */}
      <BillHighlights />
      <FitsInTabs />
      <BulbApiFeatures />
      <BillsSection />
      <BillHero />
      <SupportSection />
      <CtaBanner />
      <NewsLetterBanner />
    </div>
  );
}
