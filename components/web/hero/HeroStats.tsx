import React from "react";

const stats = [
  { value: "100%", label: "Satisfaction Guaranteed" },
  { value: "200+", label: "Happy Clients" },
  { value: "500+", label: "Jobs Completed" },
];

const HeroStats = () => {
  return (
    <div className="grid grid-cols-3 gap-4 mt-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-card p-4 rounded-xl text-center"
        >
          <p className="text-lg font-bold text-main">
            {stat.value}
          </p>
          <p className="text-xs text-muted">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
};

export default HeroStats;