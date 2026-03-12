import React from "react";
import { Bell, Search, SlidersHorizontal } from "lucide-react";

type TopBarProps = {
  logoSrc: string;
  searchPlaceholder?: string;
  onSearchClick?: () => void;
  onFilterClick?: () => void;
  onNotificationClick?: () => void;
};

const TopBar: React.FC<TopBarProps> = ({
  logoSrc,
  searchPlaceholder = "Search",
  onSearchClick,
  onFilterClick,
  onNotificationClick,
}) => {
  return (
    <div className="w-full px-4 pt-6">
      {/* Top row */}
      <div className="flex items-center justify-between">
        {/* Logo */}
        <img
          src={logoSrc}
          alt="Logo"
          className="h-12 w-auto object-contain"
        />

        {/* Notification */}
        <div
          className="relative cursor-pointer"
          onClick={onNotificationClick}
        >
          <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center border">
            <Bell className="h-5 w-5 text-black" />
          </div>

          {/* Green dot */}
          <span className="absolute top-0 right-0 h-2.5 w-2.5 rounded-full bg-[#038910]" />
        </div>
      </div>

      {/* Search row */}
      <div className="mt-5 flex items-center gap-4">
        {/* Search box */}
        <div
          className="flex flex-1 items-center gap-2 bg-white px-4 py-3 rounded-lg border cursor-pointer"
          onClick={onSearchClick}
        >
          <Search className="h-4 w-4 text-[#038910]" />
          <span className="text-sm text-gray-400 font-poppins">
            {searchPlaceholder}
          </span>
        </div>

        {/* Filter button */}
        <button
          onClick={onFilterClick}
          className="h-12 w-12 flex items-center justify-center rounded-lg bg-[#038910]"
        >
          <SlidersHorizontal className="h-5 w-5 text-white" />
        </button>
      </div>
    </div>
  );
};

export default TopBar;
