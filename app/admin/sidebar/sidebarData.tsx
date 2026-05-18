import {
  LayoutDashboard,
  CalendarDays,
  BookOpen,
  Settings,
} from "lucide-react";

export const navItems = [
  {
    href: "/admin",
    label: "Dashboard",
    icon: <LayoutDashboard size={20} />,
  },
  {
    href: "/admin/bookings",
    label: "Bookings",
    icon: <BookOpen size={20} />,
  },
  {
    href: "/admin/schedule",
    label: "Schedule",
    icon: <CalendarDays size={20} />,
  },
  {
    href: "/admin/settings",
    label: "Settings",
    icon: <Settings size={20} />,
  },
];