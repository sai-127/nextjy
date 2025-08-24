import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { BlogPost } from "@shared/schema";

export default function BlogPreview() {
  const { data: posts = [], isLoading } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog", "limit=3"],
    queryFn: async () => {
      const response = await fetch("/api/blog?limit=3");
      if (!response.ok) {
        throw new Error('Failed to fetch blog posts');
      }
      return response.json();
    },
  });

  if (isLoading) {
    return (
      <section className="py-16 bg-card-bg">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-5xl text-center mb-12 text-white">THE REPORTS: YOUR NUTRITION BLOG</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-charcoal rounded-xl h-96 animate-pulse" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  const mockPosts = [
    {
      id: 1,
      title: "BEST PRE-WORKOUT FOR AHMEDABAD'S CLIMATE",
      excerpt: "Discover which pre-workout supplements work best in Ahmedabad's hot and humid climate...",
      imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      category: "Supplements",
      publishedAt: "2024-12-15T00:00:00Z",
      slug: "best-pre-workout-ahmedabad-climate"
    },
    {
      id: 2,
      title: "PARTNERING WITH FITNESS ONE AHMEDABAD",
      excerpt: "We're excited to announce our partnership with one of Ahmedabad's premier fitness centers...",
      imageUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      category: "Community",
      publishedAt: "2024-12-12T00:00:00Z",
      slug: "partnership-fitness-one-ahmedabad"
    },
    {
      id: 3,
      title: "COMPLETE PROTEIN GUIDE FOR BEGINNERS",
      excerpt: "Everything you need to know about protein supplements, timing, and dosage for optimal results...",
      imageUrl: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      category: "Nutrition",
      publishedAt: "2024-12-10T00:00:00Z",
      slug: "complete-protein-guide-beginners"
    }
  ];

  const displayPosts = posts.length > 0 ? posts : mockPosts;

  return (
    <section className="py-16 bg-card-bg" data-testid="blog-preview">
      <div className="container mx-auto px-4">
        <h2 className="font-heading text-5xl text-center mb-4 text-white">THE REPORTS: YOUR NUTRITION BLOG</h2>
        <p className="text-center text-gray-300 mb-12 max-w-2xl mx-auto">
          Expert nutrition advice, workout tips, and supplement guides tailored for Ahmedabad's fitness community.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayPosts.map((post, index) => (
            <article 
              key={post.id || index} 
              className="bg-charcoal rounded-xl overflow-hidden group cursor-pointer"
              data-testid={`blog-post-${index}`}
            >
              <Link href={`/blog/${post.slug}`}>
                <img 
                  src={post.imageUrl || `https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400`} 
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  data-testid={`blog-post-image-${index}`}
                />
              </Link>
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-400 mb-3">
                  <span data-testid={`blog-post-date-${index}`}>
                    {new Date(post.publishedAt || '').toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </span>
                  <span className="mx-2">•</span>
                  <span data-testid={`blog-post-category-${index}`}>{post.category}</span>
                </div>
                <Link href={`/blog/${post.slug}`}>
                  <h3 className="font-heading text-xl mb-3 group-hover:text-electric-orange transition-colors" data-testid={`blog-post-title-${index}`}>
                    {post.title}
                  </h3>
                </Link>
                <p className="text-gray-300 text-sm mb-4" data-testid={`blog-post-excerpt-${index}`}>
                  {post.excerpt}
                </p>
                <Link href={`/blog/${post.slug}`}>
                  <Button 
                    variant="link" 
                    className="text-electric-orange font-semibold text-sm hover:text-light-orange transition-colors p-0"
                    data-testid={`blog-post-read-more-${index}`}
                  >
                    READ MORE →
                  </Button>
                </Link>
              </div>
            </article>
          ))}
        </div>
        
        <div className="text-center mt-8">
          <Link href="/blog">
            <Button 
              className="bg-electric-orange hover:bg-light-orange text-white font-bold py-3 px-8 rounded-lg transition-colors"
              data-testid="read-more-articles-button"
            >
              READ MORE ARTICLES
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
