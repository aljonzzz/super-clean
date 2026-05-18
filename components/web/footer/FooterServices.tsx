import React from "react";

const FooterServices: React.FC = () => {
  return (
    <div>
      <h3 className="font-semibold mb-4 text-main">Services</h3>

      <ul className="space-y-2 text-sm text-muted">
        <li className="hover:text-[rgb(var(--color-primary))] transition">
          House Cleaning
        </li>
        <li className="hover:text-[rgb(var(--color-primary))] transition">
          Office Cleaning
        </li>
        <li className="hover:text-[rgb(var(--color-primary))] transition">
          Deep Cleaning
        </li>
        <li className="hover:text-[rgb(var(--color-primary))] transition">
          Move-in / Move-out
        </li>
      </ul>
    </div>
  );
};

export default FooterServices;