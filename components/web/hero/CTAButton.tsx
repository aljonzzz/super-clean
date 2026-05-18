import React from "react";

type Props = {
  label: string;
  href?: string;
  variant?: "primary" | "outline";
  onClick?: () => void;
};

const CTAButton: React.FC<Props> = ({
  label,
  href,
  variant = "primary",
  onClick,
}) => {
  const base =
    "px-6 py-3 rounded-full font-medium flex items-center justify-center transition-all duration-300 ease-out transform";

  const styles =
    variant === "primary"
      ? "btn-primary text-white"
      : "btn-outline text-[rgb(var(--cta-text))]";

  // If href exists → render link, otherwise button
  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={`${base} ${styles} hover:scale-105 active:scale-95`}
      >
        {label}
      </a>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`${base} ${styles} hover:scale-105 active:scale-95`}
    >
      {label}
    </button>
  );
};

export default CTAButton;