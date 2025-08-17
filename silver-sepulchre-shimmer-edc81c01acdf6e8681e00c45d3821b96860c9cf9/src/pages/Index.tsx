import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import StoriesCarousel from "@/components/home/StoriesCarousel";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import CategoriesSection from "@/components/home/CategoriesSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        <HeroSection />
        <StoriesCarousel />
        <CategoriesSection />
        <FeaturedProducts />
        <TestimonialsSection />
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
