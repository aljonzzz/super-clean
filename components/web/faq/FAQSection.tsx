import React from "react";
import FAQItem from "./FAQItem";
import { faqData } from "./FAQData";

const FAQSection: React.FC = () => {
  return (
    <section className="bg-base-sec py-16 px-6">
      <div className="max-w-5xl mx-auto">
        {/* TITLE */}
        <div className="mb-8">
          <p className="text-sm text-muted">Might help you with</p>
          <h2 className="text-4xl md:text-3xl font-bold text-main">
            Frequently Ask
          </h2>
        </div>

        {/* FAQ LIST */}
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <FAQItem
              key={index}
              question={item.question}
              answer={item.answer}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;