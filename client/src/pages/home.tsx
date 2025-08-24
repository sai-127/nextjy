import { useAuth } from "@/hooks/useAuth";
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
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const { isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" data-testid="loading-spinner"/>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" data-testid="home-page">
      <AnnouncementBar />
      <Header />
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
