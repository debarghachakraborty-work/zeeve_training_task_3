"use client"
import { ReactNode, useContext } from "react";

import { SidebarContext } from "@/_components/Sidebar"

type SideBarItemProps = {
  icon: ReactNode;
  text: string;
};

export default function SideBarItem({ icon, text }: SideBarItemProps) {

  const isExpanded = useContext(SidebarContext);

  return (
    <li
      className="relative flex items-center p-2 rounded-lg text-white hover:bg-gray-700 cursor-pointer group"
    >
      {icon}

      
      <span
        className={`overflow-hidden transition-all ${
          isExpanded ? "w-52 ml-3" : "w-0"
        }`}
      >
        {text}
      </span>

      {!isExpanded && (
        <div
          className="absolute left-full rounded-md px-2 py-1 ml-6 
          bg-gray-800 text-white text-sm 
          invisible opacity-20 -translate-x-3 transition-all 
          group-hover:visible group-hover:opacity-100 group-hover:translate-x-0 
          whitespace-nowrap z-50"
        >
          {text}
        </div>
      )}
    </li>
  );
}