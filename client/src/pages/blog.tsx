import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, Calendar, Tag, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import AnnouncementBar from "@/components/layout/announcement-bar";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { BlogPost } from "@shared/schema";

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const { data: posts = [], isLoading, error } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog"],
    queryFn: async () => {
      const response = await fetch("/api/blog");
      if (!response.ok) {
        throw new Error('Failed to fetch blog posts');
      }
      return response.json();
    },
  });

  // Mock data for when no real posts exist
  const mockPosts: BlogPost[] = [
    {
      id: 1,
      title: "Best Pre-Workout for Ahmedabad's Climate",
      slug: "best-pre-workout-ahmedabad-climate",
      excerpt: "Discover which pre-workout supplements work best in Ahmedabad's hot and humid climate. We break down the science behind heat tolerance and supplement effectiveness.",
      content: "",
      imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      category: "Supplements",
      isPublished: true,
      publishedAt: "2024-12-15T00:00:00Z",
      createdAt: "2024-12-15T00:00:00Z",
      updatedAt: "2024-12-15T00:00:00Z",
    },
    {
      id: 2,
      title: "Partnership with Fitness One Ahmedabad",
      slug: "partnership-fitness-one-ahmedabad",
      excerpt: "We're excited to announce our partnership with one of Ahmedabad's premier fitness centers. Learn about exclusive member benefits and supplement packages.",
      content: "",
      imageUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      category: "Community",
      isPublished: true,
      publishedAt: "2024-12-12T00:00:00Z",
      createdAt: "2024-12-12T00:00:00Z",
      updatedAt: "2024-12-12T00:00:00Z",
    },
    {
      id: 3,
      title: "Complete Protein Guide for Beginners",
      slug: "complete-protein-guide-beginners",
      excerpt: "Everything you need to know about protein supplements, timing, and dosage for optimal results. Perfect guide for fitness newcomers in Ahmedabad.",
      content: "",
      imageUrl: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      category: "Nutrition",
      isPublished: true,
      publishedAt: "2024-12-10T00:00:00Z",
      createdAt: "2024-12-10T00:00:00Z",
      updatedAt: "2024-12-10T00:00:00Z",
    },
    {
      id: 4,
      title: "Local Gym Review: OTH Fitness Satellite",
      slug: "oth-fitness-satellite-review",
      excerpt: "An in-depth review of OTH Fitness in Satellite, Ahmedabad. Equipment quality, trainers, and why we recommend their supplement programs.",
      content: "",
      imageUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      category: "Gym Reviews",
      isPublished: true,
      publishedAt: "2024-12-08T00:00:00Z",
      createdAt: "2024-12-08T00:00:00Z",
      updatedAt: "2024-12-08T00:00:00Z",
    },
    {
      id: 5,
      title: "Creatine Myths Debunked",
      slug: "creatine-myths-debunked",
      excerpt: "Separating fact from fiction about creatine supplementation. Common misconceptions and the real science behind this popular supplement.",
      content: "",
      imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      category: "Education",
      isPublished: true,
      publishedAt: "2024-12-05T00:00:00Z",
      createdAt: "2024-12-05T00:00:00Z",
      updatedAt: "2024-12-05T00:00:00Z",
    },
    {
      id: 6,
      title: "Monsoon Fitness: Staying Active During Rainy Season",
      slug: "monsoon-fitness-ahmedabad",
      excerpt: "How to maintain your fitness routine during Ahmedabad's monsoon season. Indoor workout tips and supplement adjustments for the rainy months.",
      content: "",
      imageUrl: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      category: "Fitness Tips",
      isPublished: true,
      publishedAt: "2024-12-01T00:00:00Z",
      createdAt: "2024-12-01T00:00:00Z",
      updatedAt: "2024-12-01T00:00:00Z",
    },
  ];

  const displayPosts = posts.length > 0 ? posts : mockPosts;
  
  // Filter posts
  const filteredPosts = displayPosts.filter(post => {
    const matchesSearch = !searchQuery || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Get unique categories
  const categories = [...new Set(displayPosts.map(post => post.category))].filter(Boolean);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
  };

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <AnnouncementBar />
        <Header />
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="font-heading text-3xl mb-4">Failed to Load Blog</h1>
          <p className="text-gray-400 mb-6">Something went wrong while loading our blog posts.</p>
          <Button 
            onClick={() => window.location.reload()}
            className="bg-electric-orange hover:bg-light-orange"
            data-testid="retry-blog-button"
          >
            Try Again
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" data-testid="blog-page">
      <AnnouncementBar />
      <Header />
      
      {/* Hero Section */}
      <section className="py-16 bg-card-bg" data-testid="blog-hero">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading text-5xl mb-4">THE REPORTS</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            Your comprehensive nutrition and fitness blog. Expert advice, local insights, 
            and everything you need to know about supplementation in Ahmedabad.
          </p>
          
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-md mx-auto">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-background border-border-gray pl-10 pr-4 py-3"
                data-testid="blog-search-input"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </form>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="flex gap-8">
          {/* Sidebar */}
          <aside className="w-64 space-y-8" data-testid="blog-sidebar">
            {/* Categories Filter */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-heading text-lg mb-4">CATEGORIES</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      selectedCategory === null 
                        ? 'bg-electric-orange text-white' 
                        : 'text-gray-300 hover:text-white hover:bg-card-bg'
                    }`}
                    data-testid="category-filter-all"
                  >
                    All Posts ({displayPosts.length})
                  </button>
                  {categories.map(category => {
                    const count = displayPosts.filter(post => post.category === category).length;
                    return (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
                          selectedCategory === category 
                            ? 'bg-electric-orange text-white' 
                            : 'text-gray-300 hover:text-white hover:bg-card-bg'
                        }`}
                        data-testid={`category-filter-${category?.toLowerCase().replace(' ', '-')}`}
                      >
                        {category} ({count})
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Popular Posts */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-heading text-lg mb-4">POPULAR POSTS</h3>
                <div className="space-y-4">
                  {displayPosts.slice(0, 3).map((post, index) => (
                    <Link key={post.id} href={`/blog/${post.slug}`}>
                      <div className="group cursor-pointer" data-testid={`popular-post-${index}`}>
                        <h4 className="font-semibold text-sm group-hover:text-electric-orange transition-colors mb-1">
                          {post.title}
                        </h4>
                        <p className="text-xs text-gray-400">
                          {new Date(post.publishedAt || '').toLocaleDateString()}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Active Filters */}
            {(searchQuery || selectedCategory) && (
              <div className="mb-6" data-testid="active-filters">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm text-gray-400">Active filters:</span>
                  {searchQuery && (
                    <Badge variant="secondary" className="bg-electric-orange text-white">
                      Search: "{searchQuery}"
                      <button 
                        onClick={() => setSearchQuery("")}
                        className="ml-2 hover:text-gray-300"
                        data-testid="clear-search-filter"
                      >
                        ×
                      </button>
                    </Badge>
                  )}
                  {selectedCategory && (
                    <Badge variant="secondary" className="bg-electric-orange text-white">
                      Category: {selectedCategory}
                      <button 
                        onClick={() => setSelectedCategory(null)}
                        className="ml-2 hover:text-gray-300"
                        data-testid="clear-category-filter"
                      >
                        ×
                      </button>
                    </Badge>
                  )}
                </div>
              </div>
            )}

            {/* Posts Grid */}
            {isLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-card-bg rounded-xl h-96 animate-pulse" data-testid={`blog-skeleton-${i}`} />
                ))}
              </div>
            ) : filteredPosts.length === 0 ? (
              <div className="text-center py-16">
                <h2 className="font-heading text-2xl mb-4" data-testid="no-posts-title">No Posts Found</h2>
                <p className="text-gray-400 mb-6">
                  {searchQuery || selectedCategory 
                    ? "Try adjusting your search or filter criteria."
                    : "No blog posts available at the moment."
                  }
                </p>
                {(searchQuery || selectedCategory) && (
                  <Button 
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory(null);
                    }}
                    className="bg-electric-orange hover:bg-light-orange"
                    data-testid="clear-all-filters"
                  >
                    Clear All Filters
                  </Button>
                )}
              </div>
            ) : (
              <>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8" data-testid="blog-posts-grid">
                  {filteredPosts.map((post, index) => (
                    <article 
                      key={post.id} 
                      className="bg-card-bg rounded-xl overflow-hidden group cursor-pointer hover:transform hover:scale-105 transition-all duration-300"
                      data-testid={`blog-post-card-${index}`}
                    >
                      <Link href={`/blog/${post.slug}`}>
                        <img 
                          src={post.imageUrl || "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"} 
                          alt={post.title}
                          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                          data-testid={`blog-post-image-${index}`}
                        />
                      </Link>
                      <div className="p-6">
                        <div className="flex items-center gap-4 text-sm text-gray-400 mb-3">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            <span data-testid={`blog-post-date-${index}`}>
                              {new Date(post.publishedAt || '').toLocaleDateString('en-US', { 
                                year: 'numeric', 
                                month: 'short', 
                                day: 'numeric' 
                              })}
                            </span>
                          </div>
                          {post.category && (
                            <div className="flex items-center gap-1">
                              <Tag className="h-3 w-3" />
                              <span data-testid={`blog-post-category-${index}`}>{post.category}</span>
                            </div>
                          )}
                        </div>
                        
                        <Link href={`/blog/${post.slug}`}>
                          <h3 className="font-heading text-xl mb-3 group-hover:text-electric-orange transition-colors" data-testid={`blog-post-title-${index}`}>
                            {post.title}
                          </h3>
                        </Link>
                        
                        <p className="text-gray-300 text-sm mb-4 line-clamp-3" data-testid={`blog-post-excerpt-${index}`}>
                          {post.excerpt}
                        </p>
                        
                        <Link href={`/blog/${post.slug}`}>
                          <Button 
                            variant="link" 
                            className="text-electric-orange font-semibold text-sm hover:text-light-orange transition-colors p-0 group"
                            data-testid={`blog-post-read-more-${index}`}
                          >
                            Read More 
                            <ArrowRight className="h-3 w-3 ml-1 group-hover:translate-x-1 transition-transform" />
                          </Button>
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Load More Button */}
                {filteredPosts.length >= 9 && (
                  <div className="text-center">
                    <Button 
                      className="bg-electric-orange hover:bg-light-orange text-white font-bold py-3 px-8"
                      data-testid="load-more-posts-button"
                    >
                      LOAD MORE POSTS
                    </Button>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
}
