import React from "react";

type Props = {
  label: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
};

const CTAButton: React.FC<Props> = ({
  label,
  onClick,
  type = "button",
  className,
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`
        bg-[rgb(var(--color-primary))]
        px-4 py-2 
        rounded-full 
        text-sm font-medium 
        text-white 
        transition-transform duration-200 
        hover:scale-105 
        active:scale-95
        ${className || ""}
      `}
    >
      {label}
    </button>
  );
};

export default CTAButton;