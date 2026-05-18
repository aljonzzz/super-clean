import React from "react";

type Props = {
  active: string;
  setActive: (val: string) => void;
};

const tabs = ["Service 1", "Service 2", "Service 3"];

const PricingTabs: React.FC<Props> = ({ active, setActive }) => {
  return (
    <div className="inline-flex bg-[rgb(var(--color-bg-third))] rounded-full p-1">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActive(tab)}
          className={`px-5 py-2 rounded-full text-sm ${
            active === tab
              ? "bg-card text-main shadow"
              : "text-muted hover:text-main"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default PricingTabs;