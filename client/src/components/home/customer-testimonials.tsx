import { Star } from "lucide-react";

export default function CustomerTestimonials() {
  const testimonials = [
    {
      name: "Rahul S.",
      location: "Gym Enthusiast, Prahlad Nagar",
      review: "Same day delivery in Ahmedabad is a game-changer! Got my protein powder within 4 hours. Quality is authentic and prices are competitive.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
    },
    {
      name: "Priya M.",
      location: "Yoga Instructor, Satellite",
      review: "Love the QR code verification feature! I can check authenticity before consuming. Their expert advice helped me choose the right supplements.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b332c1aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
    },
    {
      name: "Kiran P.",
      location: "Personal Trainer, Vastrapur",
      review: "As a trainer, I recommend The Next Level to all my clients. Best prices in Ahmedabad and they understand local fitness community needs.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
    },
  ];

  return (
    <section className="py-16 bg-charcoal" data-testid="customer-testimonials">
      <div className="container mx-auto px-4">
        <h2 className="font-heading text-5xl text-center mb-12 text-white">
          HEAR FROM AHMEDABAD'S FITNESS COMMUNITY
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-card-bg rounded-xl p-6" data-testid={`testimonial-${index}`}>
              <div className="flex items-center mb-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                  data-testid={`testimonial-image-${index}`}
                />
                <div className="ml-4">
                  <h4 className="font-semibold" data-testid={`testimonial-name-${index}`}>
                    {testimonial.name}
                  </h4>
                  <p className="text-gray-400 text-sm" data-testid={`testimonial-location-${index}`}>
                    {testimonial.location}
                  </p>
                </div>
              </div>
              <div className="flex text-yellow-400 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-gray-300" data-testid={`testimonial-review-${index}`}>
                "{testimonial.review}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
