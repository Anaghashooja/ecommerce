import React from "react";
import {
  Home,
  ShoppingBag,
  Heart,
  User,
} from "lucide-react"; // or iconsax if you use it

type NavItem = {
  id: number;
  label: string;
  icon: React.ReactNode;
  active?: boolean;
  badge?: number;
};

const navItems: NavItem[] = [
  {
    id: 1,
    label: "Home",
    icon: <Home size={24} />,
    active: true,
  },
  {
    id: 2,
    label: "Cart",
    icon: <ShoppingBag size={24} />,
    badge: 1,
  },
  {
    id: 3,
    label: "Favourite",
    icon: <Heart size={24} />,
    badge: 2,
  },
  {
    id: 4,
    label: "Account",
    icon: <User size={24} />,
  },
];

const MobileBottomNav: React.FC = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 w-full z-50">
      {/* Main Bar */}
      <div className="bg-white shadow-[0_-5px_10px_rgba(53,68,119,0.09)] rounded-t-[30px] px-6 pt-4 pb-2">
        <div className="flex justify-between items-center">
          {navItems.map((item) => (
            <div
              key={item.id}
              className="relative flex flex-col items-center gap-1"
            >
              {/* Badge */}
              {item.badge && (
                <span className="absolute -top-1 right-1 w-4 h-4 rounded-full bg-[#F4B321] text-white text-[10px] flex items-center justify-center font-medium">
                  {item.badge}
                </span>
              )}

              {/* Icon */}
              <div
                className={`${
                  item.active
                    ? "text-[#038910]"
                    : "text-[#A0A0A0]"
                }`}
              >
                {item.icon}
              </div>

              {/* Label */}
              <span
                className={`text-[12px] font-poppins ${
                  item.active
                    ? "text-[#038910]"
                    : "text-[#A0A0A0]"
                }`}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom indicator */}
        <div className="flex justify-center mt-3">
          <div className="w-32 h-1 bg-[#DFDFDF] rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default MobileBottomNav;
