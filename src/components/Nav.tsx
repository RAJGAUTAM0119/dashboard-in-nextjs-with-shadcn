import React from "react";
import { Search, LucideSettings, LayoutDashboard, Moon } from "lucide-react";

const Nav = () => {
  return (
    <div>
      <div className="flex justify-between items-center bg-gray-100 p-3 border-gray-400 rounded-2xl">
        <div className="font-sans font-bold text-[22px]">DashBoard</div>
        <div className="flex gap-4">
          <div>
            <Search
              size={20}
              className="cursor-pointer hover:text-blue-400 duration-200"
            ></Search>
          </div>
          <div>
            <LucideSettings
              size={20}
              className="cursor-pointer hover:text-blue-400 duration-200"
            ></LucideSettings>
          </div>
          <div>
            <LayoutDashboard
              size={20}
              className="cursor-pointer hover:text-blue-400 duration-200"
            ></LayoutDashboard>
          </div>
          <div>
            <Moon
              size={20}
              className="cursor-pointer hover:text-blue-400 duration-200"
            ></Moon>
          </div>
          <div></div>
          <div></div>
        </div>
      </div>
    </div>
  );
};

export default Nav;
