import HeroSection from "./hero.section";
import FeatureSection from "./feature.section";
import FeaturedProducts from "./featured.products";
import CategoriesSection from "./categories.section";

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <HeroSection />

      {/* Features */}
      <FeatureSection />

      {/* Featured Products */}
      <FeaturedProducts />

      {/* Categories */}
      <CategoriesSection />
    </div>
  );
};

export default Home;
