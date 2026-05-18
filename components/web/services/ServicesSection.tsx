import React from "react";
import ServiceCard from "./ServiceCard";
import { servicesData } from "./servicesData";

const ServicesSection = () => {
  return (
    <section className="py-20 px-6 bg-base-sec">
      <div className="max-w-6xl mx-auto space-y-10">

        {/* Header */}
        <div className="text-center space-y-2">
          <p className="text-muted text-sm">Our Services</p>
          <h2 className="text-main text-3xl md:text-4xl font-bold">
            We’ve got what you need!
          </h2>
        </div>

        {/* Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              description={service.description}
              image={service.image}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;