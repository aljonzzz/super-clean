import React from "react";
import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";
import HeroStats from "./HeroStats";
import GlowOrbs from "@/components/ui/GlowOrbs";

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen flex items-center bg-base overflow-hidden">
      
      {/* 🌟 Glow Background */}
      <GlowOrbs />

      {/* CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 lg:px-16 py-12 grid md:grid-cols-2 gap-12 items-center">
        
        {/* LEFT SIDE */}
        <div className="flex flex-col justify-center">
          <HeroContent />
          <HeroStats />
        </div>

        {/* RIGHT SIDE */}
        <div className="flex justify-center md:justify-end">
          <HeroImage />
        </div>

      </div>
    </section>
  );
};

export default Hero;