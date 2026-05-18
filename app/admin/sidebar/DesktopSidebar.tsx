"use client";

import SidebarButton from "./SidebarButton";
import { navItems } from "./sidebarData";

import { Settings } from "lucide-react";

type Props = {
  width: number;
  pathname: string;
  adminName: string;
  handleMouseDown: (e: React.MouseEvent) => void;
};

export default function DesktopSidebar({
  width,
  pathname,
  adminName,
  handleMouseDown,
}: Props) {
  return (
    <aside
      style={{ width }}
      className="
        hidden md:flex
        relative
        h-screen
        sticky top-0
        bg-card
        border-r border-white/10
        flex-col justify-between
        p-4
        overflow-hidden
        transition-[width]
        duration-200
      "
    >
      {/* DRAG HANDLE */}
      <div
        onMouseDown={handleMouseDown}
        className="
          absolute right-0 top-0
          h-full w-2
          cursor-ew-resize
          bg-transparent
        "
      />

      {/* TOP */}
      <div>
        {/* PROFILE */}
        <div className="flex items-center gap-4 mb-10 select-none pointer-events-none">
          <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center text-black font-black text-lg">
            {adminName.charAt(0)}
          </div>

          {width > 120 && (
            <div>
              <p className="text-xs text-muted">
                Admin
              </p>

              <h2 className="font-bold text-lg">
                {adminName}
              </h2>
            </div>
          )}
        </div>

        {/* NAV */}
        <nav className="space-y-2">
          {navItems.slice(0, 3).map((item) => (
            <SidebarButton
              key={item.href}
              href={item.href}
              icon={item.icon}
              label={item.label}
              active={pathname === item.href}
              expanded={width > 120}
            />
          ))}
        </nav>
      </div>

      {/* BOTTOM */}
      <div>
        <SidebarButton
          href="/admin/settings"
          icon={<Settings size={20} />}
          label="Settings"
          active={pathname === "/admin/settings"}
          expanded={width > 120}
        />
      </div>
    </aside>
  );
}