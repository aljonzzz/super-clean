import Image from "next/image";
import React from "react";

const HeroImage = () => {
  return (
    <div className="relative w-full max-w-lg">
      <div className="rounded-2xl overflow-hidden shadow-lg">
        <Image
          src="/img/Cleaning-Service-Web_image170.png"
          alt="Cleaning Service"
          width={500}
          height={500}
          className="object-cover w-full h-full"
        />
      </div>

      {/* Floating Card */}
      <div className="absolute bottom-4 left-4 bg-card p-4 rounded-xl text-sm">
        <p className="font-semibold text-main">
          100% Satisfaction
        </p>
        <p className="text-muted text-xs">
          Guaranteed service quality
        </p>
      </div>
    </div>
  );
};

export default HeroImage;