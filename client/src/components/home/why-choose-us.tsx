import { Truck, Award, Trophy, Users } from "lucide-react";

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: Truck,
      title: "HYPERLOCAL DELIVERY",
      description: "Your orders delivered to Vastrapur, Navrangpura, and all of Ahmedabad on the same day.",
    },
    {
      icon: Award,
      title: "100% AUTHENTIC",
      description: "Every product features a QR code for instant lab verification and authenticity check.",
    },
    {
      icon: Trophy,
      title: "EXPERT CURATION",
      description: "Our products are trusted by local athletes and gyms across Ahmedabad.",
    },
    {
      icon: Users,
      title: "COMMUNITY SUPPORT",
      description: "Get free advice from our certified nutritionists and fitness experts.",
    },
  ];

  return (
    <section className="py-16 bg-card-bg" data-testid="why-choose-us">
      <div className="container mx-auto px-4">
        <h2 className="font-heading text-5xl text-center mb-12 text-white">WHY THE NEXT LEVEL NUTRITION?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="text-center group" data-testid={`reason-${index}`}>
              <div className="bg-electric-orange w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-light-orange transition-colors">
                <reason.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-heading text-2xl mb-3">{reason.title}</h3>
              <p className="text-gray-300">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
