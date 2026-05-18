import React from "react";

const FooterLinks: React.FC = () => {
  return (
    <div>
      <h3 className="font-semibold mb-4 text-main">Quick Links</h3>

      <ul className="space-y-2 text-sm text-muted">
        <li className="hover:text-[rgb(var(--color-primary))] cursor-pointer transition">
          Home
        </li>
        <li className="hover:text-[rgb(var(--color-primary))] cursor-pointer transition">
          About Us
        </li>
        <li className="hover:text-[rgb(var(--color-primary))] cursor-pointer transition">
          Services
        </li>
        <li className="hover:text-[rgb(var(--color-primary))] cursor-pointer transition">
          Contact
        </li>
      </ul>
    </div>
  );
};

export default FooterLinks;