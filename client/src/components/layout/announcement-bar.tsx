import { Flame } from "lucide-react";

export default function AnnouncementBar() {
  return (
    <div 
      className="bg-electric-orange text-white text-center py-2 px-4 font-semibold text-sm sticky top-0 z-50"
      data-testid="announcement-bar"
    >
      <div className="flex items-center justify-center gap-2">
        <Flame className="h-4 w-4" />
        <span>Free & Same-Day Delivery across Ahmedabad on orders over ₹1000! | COD Available</span>
        <Flame className="h-4 w-4" />
      </div>
    </div>
  );
}
