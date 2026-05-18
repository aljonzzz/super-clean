import React from "react";
import AboutImage from "./AboutImage";
import AboutContent from "./AboutContent";

const AboutSection: React.FC = () => {
  return (
    <section className="bg-base py-16 px-6 md:px-12">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 items-center gap-12">
        
        {/* Image */}
        <div className="flex justify-center md:justify-end">
          <AboutImage />
        </div>

        {/* Content */}
        <div className="flex justify-center md:justify-start">
          <AboutContent />
        </div>

      </div>
    </section>
  );
};

export default AboutSection;