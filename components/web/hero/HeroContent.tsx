import React from "react";
import CTAButton from "./CTAButton";

const HeroContent = () => {
  return (
    <div className="flex flex-col gap-6 max-w-xl">

      <h1 className="text-4xl md:text-5xl font-bold text-main leading-tight">
        <span className="font-serif italic font-light">
          Professional
        </span>
        <br />
        <span>
          Home & Office{" "}
          <span className="text-[rgb(var(--color-primary))]">
            Cleaning Services
          </span>
        </span>
      </h1>

      <p className="text-muted">
        At Super Clean, we make cleaning simple and stress-free.
      </p>

      <div className="flex gap-4">
        <CTAButton label="Book Now" href="#booking" />
        <CTAButton label="Get in Touch" href="#contact" variant="outline" />
      </div>

    </div>
  );
};

export default HeroContent;