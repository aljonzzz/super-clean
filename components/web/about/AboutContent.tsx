import React from "react";

const AboutContent: React.FC = () => {
  return (
    <div className="max-w-lg">
      <p className="text-sm text-muted mb-2">Learn more</p>

<h2 className="relative inline-block text-3xl md:text-4xl font-bold text-main mb-4">
  About Us
  <span className="absolute left-0 -bottom-2 h-[4px] w-20 bg-[rgb(var(--color-primary))]"></span>
</h2>

      <p className="text-muted mb-4 leading-relaxed">
        At Super Clean, we provide reliable, high-quality cleaning services for
        homes, offices, and vehicles. Our team is trained to deliver thorough
        results using safe and effective methods.
      </p>

      <p className="text-muted leading-relaxed">
        What started as a small team focused on attention to detail has grown
        into a trusted service committed to customer satisfaction. At Super
        Clean, we don’t just clean, we create spaces you can feel comfortable in.
      </p>
    </div>
  );
};

export default AboutContent;