import { Hero } from "@/components/hero";
import { AboutBrief } from "@/components/about-brief";
import { Features } from "@/components/features";
import { ProductCategories } from "@/components/product-categories";

export default function Home() {
  return (
    <main>
      <Hero />
      <AboutBrief />
      <ProductCategories />
      <Features />
    </main>
  );
}
