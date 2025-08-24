import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, ShoppingCart, User, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/lib/cart";
import { useAuth } from "@/hooks/useAuth";
import CartOverlay from "@/components/cart/cart-overlay";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [, setLocation] = useLocation();
  const { itemCount } = useCart();
  const { user } = useAuth();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  const navLinks = [
    { href: "/products", label: "Categories" },
    { href: "/products?bestseller=true", label: "Best Sellers" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <>
      <header className="bg-charcoal border-b border-border-gray sticky top-8 z-40">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-8">
              <Link 
                href="/" 
                className="text-2xl font-heading text-electric-orange tracking-wider"
                data-testid="logo-link"
              >
                THE NEXT LEVEL NUTRITION
              </Link>
              <nav className="hidden lg:flex space-x-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="hover:text-electric-orange transition-colors"
                    data-testid={`nav-link-${link.label.toLowerCase().replace(' ', '-')}`}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Search Bar */}
              <form onSubmit={handleSearch} className="hidden md:flex relative">
                <Input 
                  type="text" 
                  placeholder="Search supplements..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-card-bg border-border-gray rounded-lg px-4 py-2 text-white placeholder-gray-400 w-64 focus:border-electric-orange"
                  data-testid="search-input"
                />
                <Button 
                  type="submit"
                  variant="ghost" 
                  size="sm"
                  className="absolute right-1 top-1 text-gray-400 hover:text-electric-orange"
                  data-testid="search-button"
                >
                  <Search className="h-4 w-4" />
                </Button>
              </form>
              
              {/* Cart Icon */}
              <Button
                variant="ghost"
                size="sm"
                className="relative hover:text-electric-orange transition-colors"
                onClick={() => setIsCartOpen(true)}
                data-testid="cart-button"
              >
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <span 
                    className="absolute -top-2 -right-2 bg-electric-orange text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                    data-testid="cart-item-count"
                  >
                    {itemCount}
                  </span>
                )}
              </Button>
              
              {/* User Account */}
              {user ? (
                <Button
                  variant="ghost"
                  size="sm"
                  className="hover:text-electric-orange transition-colors"
                  onClick={() => setLocation("/profile")}
                  data-testid="profile-button"
                >
                  <User className="h-5 w-5" />
                </Button>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  className="hover:text-electric-orange transition-colors"
                  onClick={() => window.location.href = "/api/login"}
                  data-testid="login-button"
                >
                  <User className="h-5 w-5" />
                </Button>
              )}
              
              {/* Mobile Menu */}
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden hover:text-electric-orange transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                data-testid="mobile-menu-button"
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="lg:hidden border-t border-border-gray py-4" data-testid="mobile-menu">
              <nav className="flex flex-col space-y-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="hover:text-electric-orange transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                    data-testid={`mobile-nav-link-${link.label.toLowerCase().replace(' ', '-')}`}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="mt-4">
                <div className="flex gap-2">
                  <Input 
                    type="text" 
                    placeholder="Search supplements..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-card-bg border-border-gray text-white placeholder-gray-400 focus:border-electric-orange"
                    data-testid="mobile-search-input"
                  />
                  <Button 
                    type="submit"
                    size="sm"
                    className="bg-electric-orange hover:bg-light-orange"
                    data-testid="mobile-search-button"
                  >
                    <Search className="h-4 w-4" />
                  </Button>
                </div>
              </form>
            </div>
          )}
        </div>
      </header>

      <CartOverlay isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
