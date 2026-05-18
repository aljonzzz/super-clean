import React from "react";
import Image from "next/image";
import { Phone, Mail } from "lucide-react";

const ContactInfo: React.FC = () => {
  return (
    <div className="flex flex-col items-center md:items-start gap-6">
      
      {/* LOGO IMAGE */}
      <div className="relative w-52 h-32">
        <Image
          src="/img/Cleaning Service Web_image25.png" // 👈 your file
          alt="Super Clean Logo"
          fill
          className="object-contain drop-shadow-lg"
          priority
        />
      </div>

      {/* DESCRIPTION */}
      <p className="text-muted text-center md:text-left max-w-sm">
        Need professional cleaning services? Reach out anytime and we’ll make your space spotless.
      </p>

      {/* CONTACT DETAILS */}
      <div className="space-y-3 w-full">
        <div className="flex items-center gap-3">
          <Phone size={18} className="text-[rgb(var(--color-primary))]" />
          <span className="text-main">+63 912 345 6789</span>
        </div>

        <div className="flex items-center gap-3">
          <Mail size={18} className="text-[rgb(var(--color-primary))]" />
          <span className="text-main">support@superclean.com</span>
        </div>
      </div>

      <button className="btn-outline px-6 py-2 rounded-md mt-2 hover-lift">
        Call Now
      </button>
    </div>
  );
};

export default ContactInfo;