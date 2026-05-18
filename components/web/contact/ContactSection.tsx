import React from "react";
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

const ContactSection: React.FC = () => {
  return (
    <section className="bg-base py-16 px-6 md:px-12">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-1 items-start">
        
        {/* LEFT */}
                <ContactInfo />


        {/* RIGHT */}


                <div>
          <p className="text-sm text-muted mb-2">Reach out on us</p>

          <h2 className="text-3xl md:text-4xl font-bold text-main mb-6">
            Contacts
          </h2>

          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default ContactSection;