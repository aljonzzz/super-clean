"use client";

import React, { useState } from "react";
import PricingTabs from "./PricingTabs";
import PricingCard from "./PricingCard";

const PricingSection = () => {
  const [active, setActive] = useState("Service 1");

  const plans = [
    {
      title: "Basic Cleaning",
      price: 60,
      oldPrice: 85,
      downpayment: 20,
      description:
        "Ideal for light post-construction cleanup. Focuses on visible dust and debris.",
      color: "border-gray-300",
      badge: "Starter",
    },
    {
      title: "Standard Cleaning",
      price: 90,
      oldPrice: 120,
      downpayment: 30,
      description:
        "Balanced cleaning service for deeper dust removal and sanitization.",
      color: "border-green-400",
      badge: "Most Popular",
    },
    {
      title: "Premium Cleaning",
      price: 140,
      oldPrice: 180,
      downpayment: 50,
      description:
        "Full deep-clean service with detailed attention to every corner.",
      color: "border-blue-400",
      badge: "Recommended",
    },
  ];

  return (
    <section className="py-16 px-4 bg-base-sec">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-main mb-6">
          Affordable Pricing
        </h2>

        <PricingTabs active={active} setActive={setActive} />

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {plans.map((plan, i) => (
            <PricingCard key={i} {...plan} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;