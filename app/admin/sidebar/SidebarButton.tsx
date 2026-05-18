"use client";

import Link from "next/link";

type Props = {
  icon: React.ReactNode;
  label: string;
  href: string;
  active?: boolean;
  expanded?: boolean;
  onClick?: () => void;
};

export default function SidebarButton({
  icon,
  label,
  href,
  active,
  expanded,
  onClick,
}: Props) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`
        flex items-center gap-3
        px-3 py-3
        rounded-xl
        border
        transition-all duration-200

        ${expanded ? "justify-start" : "justify-center"}

        ${
          active
            ? "bg-yellow-400 text-black border-yellow-400"
            : "bg-transparent border-white/5 hover:bg-white/5"
        }
      `}
    >
      {icon}

      {expanded && (
        <span className="font-semibold select-none">
          {label}
        </span>
      )}
    </Link>
  );
}