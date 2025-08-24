import { Link } from "wouter";
import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement newsletter signup
    console.log("Newsletter signup:", email);
    setEmail("");
  };

  return (
    <footer className="bg-charcoal border-t border-border-gray py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="text-2xl font-heading text-electric-orange tracking-wider mb-4">
              THE NEXT LEVEL NUTRITION
            </div>
            <p className="text-gray-300 mb-4">
              Ahmedabad's most trusted supplement store with same-day delivery and 100% authentic products.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="text-gray-400 hover:text-electric-orange transition-colors"
                data-testid="social-instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a 
                href="#" 
                className="text-gray-400 hover:text-electric-orange transition-colors"
                data-testid="social-facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a 
                href="#" 
                className="text-gray-400 hover:text-electric-orange transition-colors"
                data-testid="social-youtube"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-lg mb-4">QUICK LINKS</h3>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/about" className="hover:text-electric-orange transition-colors" data-testid="footer-link-about">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products?bestseller=true" className="hover:text-electric-orange transition-colors" data-testid="footer-link-bestsellers">
                  Best Sellers
                </Link>
              </li>
              <li>
                <Link href="/products?featured=true" className="hover:text-electric-orange transition-colors" data-testid="footer-link-new-arrivals">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link href="/track-order" className="hover:text-electric-orange transition-colors" data-testid="footer-link-track-order">
                  Track Order
                </Link>
              </li>
              <li>
                <Link href="/authenticity" className="hover:text-electric-orange transition-colors" data-testid="footer-link-authenticity">
                  Authenticity Check
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Categories */}
          <div>
            <h3 className="font-heading text-lg mb-4">CATEGORIES</h3>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/products/whey-proteins" className="hover:text-electric-orange transition-colors" data-testid="footer-link-whey">
                  Whey Proteins
                </Link>
              </li>
              <li>
                <Link href="/products/pre-workouts" className="hover:text-electric-orange transition-colors" data-testid="footer-link-preworkout">
                  Pre-Workouts
                </Link>
              </li>
              <li>
                <Link href="/products/creatine" className="hover:text-electric-orange transition-colors" data-testid="footer-link-creatine">
                  Creatine
                </Link>
              </li>
              <li>
                <Link href="/products/vitamins" className="hover:text-electric-orange transition-colors" data-testid="footer-link-vitamins">
                  Vitamins
                </Link>
              </li>
              <li>
                <Link href="/products/healthy-foods" className="hover:text-electric-orange transition-colors" data-testid="footer-link-healthy-foods">
                  Healthy Foods
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h3 className="font-heading text-lg mb-4">CONTACT INFO</h3>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-start">
                <MapPin className="text-electric-orange mt-1 mr-3 h-4 w-4 flex-shrink-0" />
                <span data-testid="footer-address">Shop 123, Vastrapur Main Road, Ahmedabad, Gujarat 380015</span>
              </div>
              <div className="flex items-center">
                <Phone className="text-electric-orange mr-3 h-4 w-4" />
                <span data-testid="footer-phone">+91 98765 43210</span>
              </div>
              <div className="flex items-center">
                <Mail className="text-electric-orange mr-3 h-4 w-4" />
                <span data-testid="footer-email">info@thenextlevelnutrition.com</span>
              </div>
            </div>
            
            {/* Newsletter Signup */}
            <div className="mt-6">
              <h4 className="font-semibold mb-3">Get Fitness Tips & Exclusive Offers</h4>
              <form onSubmit={handleNewsletterSubmit} className="flex">
                <Input 
                  type="email" 
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-card-bg border-border-gray rounded-l-lg px-4 py-2 text-white placeholder-gray-400 flex-1 focus:border-electric-orange rounded-r-none"
                  data-testid="newsletter-input"
                />
                <Button 
                  type="submit"
                  className="bg-electric-orange hover:bg-light-orange text-white px-4 py-2 rounded-r-lg rounded-l-none transition-colors"
                  data-testid="newsletter-submit"
                >
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </div>
        </div>
        
        {/* Google Maps */}
        <div className="mb-8">
          <div className="bg-card-bg p-4 rounded-xl">
            <h3 className="font-heading text-lg mb-4">VISIT OUR STORE</h3>
            <div className="bg-gray-600 h-48 rounded-lg flex items-center justify-center text-gray-400">
              <div className="text-center">
                <MapPin className="mx-auto mb-2 h-8 w-8" />
                <p>Google Maps Integration</p>
                <p className="text-sm">Interactive map showing store location</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-border-gray pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm" data-testid="copyright">
            © 2024 The Next Level Nutrition. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-gray-400 hover:text-electric-orange text-sm transition-colors" data-testid="footer-link-privacy">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-400 hover:text-electric-orange text-sm transition-colors" data-testid="footer-link-terms">
              Terms of Service
            </Link>
            <Link href="/returns" className="text-gray-400 hover:text-electric-orange text-sm transition-colors" data-testid="footer-link-returns">
              Return Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
