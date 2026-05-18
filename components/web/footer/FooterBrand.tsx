import React from "react";

const FooterBrand: React.FC = () => {
  return (
    <div>
      {/* TEXT LOGO */}
      <h2 className="text-2xl font-bold text-main mb-4 tracking-wide">
        Super{" "}
        <span className="text-[rgb(var(--color-primary))]">
          Clean
        </span>
      </h2>

      {/* DESCRIPTION */}
      <p className="text-muted text-sm leading-relaxed">
        Professional cleaning services for homes and offices. We make your space
        spotless, fresh, and comfortable.
      </p>
    </div>
  );
};

export default FooterBrand;