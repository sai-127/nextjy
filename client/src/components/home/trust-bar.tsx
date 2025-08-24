import { Award, Truck, Shield, UserCheck } from "lucide-react";

export default function TrustBar() {
  const trustItems = [
    {
      icon: Award,
      title: "Authenticity Guaranteed",
      description: "100% genuine products verified",
    },
    {
      icon: Truck,
      title: "Ahmedabad Same-Day Delivery",
      description: "Fast delivery across the city",
    },
    {
      icon: Shield,
      title: "Secure Payments",
      description: "Safe and protected transactions",
    },
    {
      icon: UserCheck,
      title: "Expert Advice",
      description: "Professional nutrition guidance",
    },
  ];

  return (
    <section className="py-8 bg-card-bg" data-testid="trust-bar">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {trustItems.map((item, index) => (
            <div key={index} className="group" data-testid={`trust-item-${index}`}>
              <item.icon className="w-8 h-8 mx-auto mb-3 text-white group-hover:text-electric-orange transition-colors" />
              <h3 className="font-semibold mb-1 group-hover:text-electric-orange transition-colors">
                {item.title}
              </h3>
              <p className="text-gray-300 text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
