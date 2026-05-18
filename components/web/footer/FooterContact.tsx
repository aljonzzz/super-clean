import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";

const FooterContact: React.FC = () => {
  return (
    <div>
      <h3 className="font-semibold mb-4 text-main">Contact</h3>

      <div className="space-y-3 text-sm text-muted">
        <div className="flex items-center gap-2">
          <Phone
            size={16}
            className="text-[rgb(var(--color-primary))]"
          />
          <span>+63 912 345 6789</span>
        </div>

        <div className="flex items-center gap-2">
          <Mail
            size={16}
            className="text-[rgb(var(--color-primary))]"
          />
          <span>support@superclean.com</span>
        </div>

        <div className="flex items-center gap-2">
          <MapPin
            size={16}
            className="text-[rgb(var(--color-primary))]"
          />
          <span>Quezon City, Philippines</span>
        </div>
      </div>
    </div>
  );
};

export default FooterContact;