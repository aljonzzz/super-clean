import React from "react";
import FooterBrand from "./FooterBrand";
import FooterLinks from "./FooterLinks";
import FooterServices from "./FooterServices";
import FooterContact from "./FooterContact";
import FooterBottom from "./FooterBottom";

const Footer: React.FC = () => {
  return (
    <footer className="bg-base-footer text-main pt-16 px-6 md:px-12">
      <div className="max-w-6xl mx-auto grid gap-10 md:grid-cols-4">
        <FooterBrand />
        <FooterLinks />
        <FooterServices />
        <FooterContact />
      </div>

      <FooterBottom />
    </footer>
  );
};

export default Footer; 