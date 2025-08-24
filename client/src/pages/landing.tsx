import { Button } from "@/components/ui/button";
import AnnouncementBar from "@/components/layout/announcement-bar";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import HeroSection from "@/components/home/hero-section";
import TrustBar from "@/components/home/trust-bar";
import ShopByGoal from "@/components/home/shop-by-goal";
import FeaturedCategories from "@/components/home/featured-categories";
import BestSellers from "@/components/home/best-sellers";
import WhyChooseUs from "@/components/home/why-choose-us";
import CustomerTestimonials from "@/components/home/customer-testimonials";
import BlogPreview from "@/components/home/blog-preview";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen bg-background" data-testid="landing-page">
      <AnnouncementBar />
      <Header />
      
      {/* Login CTA Banner for non-authenticated users */}
      <div className="bg-electric-orange text-white py-3 px-4 text-center" data-testid="login-banner">
        <div className="container mx-auto flex items-center justify-center gap-4">
          <span className="font-semibold">Get personalized recommendations and faster checkout!</span>
          <Button 
            onClick={handleLogin}
            variant="secondary"
            size="sm"
            className="bg-white text-electric-orange hover:bg-gray-100 font-bold"
            data-testid="login-cta-button"
          >
            LOGIN NOW
          </Button>
        </div>
      </div>

      <main>
        <HeroSection />
        <TrustBar />
        <ShopByGoal />
        <FeaturedCategories />
        <BestSellers />
        <WhyChooseUs />
        <CustomerTestimonials />
        <BlogPreview />
      </main>
      <Footer />
    </div>
  );
}
