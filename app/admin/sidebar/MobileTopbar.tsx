"use client";

import { Menu } from "lucide-react";

import SidebarButton from "./SidebarButton";
import { navItems } from "./sidebarData";

type Props = {
  mobileOpen: boolean;
  setMobileOpen: React.Dispatch<React.SetStateAction<boolean>>;
  pathname: string;
  adminName: string;
};

export default function MobileTopbar({
  mobileOpen,
  setMobileOpen,
  pathname,
  adminName,
}: Props) {
  return (
    <div className="md:hidden sticky top-0 z-50 bg-base-sec border-b border-white/10">
      <div className="flex items-center justify-between px-4 py-5">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2"
        >
          <Menu />
        </button>
      </div>

      {mobileOpen && (
        <div className="px-4 pb-4 space-y-2">
          {navItems.map((item) => (
            <SidebarButton
              key={item.href}
              href={item.href}
              icon={item.icon}
              label={item.label}
              active={pathname === item.href}
              expanded={true}
              onClick={() => setMobileOpen(false)}
            />
          ))}
        </div>
      )}
    </div>
  );
}