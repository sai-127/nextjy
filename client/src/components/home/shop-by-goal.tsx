import { Dumbbell, Zap, Heart, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function ShopByGoal() {
  const goals = [
    {
      icon: Dumbbell,
      title: "MUSCLE GAIN",
      description: "Build lean muscle with our premium protein supplements",
      goal: "muscle_gain",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    },
    {
      icon: TrendingDown,
      title: "WEIGHT LOSS",
      description: "Accelerate fat burning with our cutting supplements",
      goal: "weight_loss",
      image: "https://images.unsplash.com/photo-1549476464-37392f717541?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    },
    {
      icon: Zap,
      title: "ENERGY & ENDURANCE",
      description: "Push harder with our performance boosters",
      goal: "energy_endurance",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    },
    {
      icon: Heart,
      title: "HEALTH & WELLNESS",
      description: "Support overall health with essential vitamins",
      goal: "health_wellness",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    },
  ];

  return (
    <section className="py-16 bg-charcoal" data-testid="shop-by-goal">
      <div className="container mx-auto px-4">
        <h2 className="font-heading text-5xl text-center mb-12 text-white">FIND YOUR FUEL</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {goals.map((goal, index) => (
            <div 
              key={index} 
              className="group relative bg-card-bg rounded-xl overflow-hidden cursor-pointer transform hover:scale-105 transition-all duration-300"
              data-testid={`goal-card-${index}`}
            >
              <div 
                className="h-48 bg-cover bg-center" 
                style={{
                  backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('${goal.image}')`
                }}
              />
              <div className="p-6">
                <goal.icon className="text-electric-orange text-3xl mb-3 w-8 h-8" />
                <h3 className="font-heading text-2xl mb-2">{goal.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{goal.description}</p>
                <Link href={`/products?goal=${goal.goal}`}>
                  <Button 
                    className="opacity-0 group-hover:opacity-100 bg-electric-orange hover:bg-light-orange text-white transition-all"
                    data-testid={`explore-button-${index}`}
                  >
                    EXPLORE {goal.title}
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
