import { Link } from "wouter";

export default function FeaturedCategories() {
  const categories = [
    {
      name: "WHEY PROTEINS",
      image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      slug: "whey-proteins",
    },
    {
      name: "PRE-WORKOUTS",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      slug: "pre-workouts",
    },
    {
      name: "CREATINE",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      slug: "creatine",
    },
    {
      name: "VITAMINS",
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      slug: "vitamins",
    },
    {
      name: "HEALTHY FOODS",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
      slug: "healthy-foods",
    },
  ];

  return (
    <section className="py-16 bg-card-bg" data-testid="featured-categories">
      <div className="container mx-auto px-4">
        <h2 className="font-heading text-5xl text-center mb-12 text-white">SHOP BY CATEGORY</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((category, index) => (
            <Link key={index} href={`/products/${category.slug}`}>
              <div className="group text-center cursor-pointer" data-testid={`category-card-${index}`}>
                <div className="bg-white rounded-xl p-6 mb-4 group-hover:bg-gray-100 transition-colors">
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-32 object-contain"
                    data-testid={`category-image-${index}`}
                  />
                </div>
                <h3 className="font-heading text-xl group-hover:text-electric-orange transition-colors">
                  {category.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
