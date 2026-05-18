import React from "react";

interface Props {
  label: string;
  href: string;
  onClick?: () => void;
}

const NavItem: React.FC<Props> = ({ label, href, onClick }) => {
  return (
    <li className="list-none">
      <a
        href={href}
        onClick={onClick}
        className="relative inline-block text-white font-semibold group"
      >
        {label}

        {/* underline animation */}
        <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[rgb(var(--color-link))] transition-all duration-300 group-hover:w-full"></span>
      </a>
    </li>
  );
};

export default NavItem;