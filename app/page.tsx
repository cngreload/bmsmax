import HeroSection from "@/components/home/hero-section";
import TechStrip from "@/components/home/tech-strip";
import WorldsGrid from "@/components/home/worlds-grid";
import ProductBands from "@/components/home/product-bands";

export default function Home ()
{
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <TechStrip />
      <WorldsGrid />
      <ProductBands />
    </div>
  );
}