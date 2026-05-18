import React from "react";
import CheckItem from "./CheckItem";
import CTAButton from "../../ui/CTAButton";
import { Crown } from "lucide-react";
import { useRouter } from "next/navigation";

type Props = {
  title: string;
  price: number;
  oldPrice: number;
  downpayment: number;
  description: string;
  color?: string;
  textColor?: string;
  badge?: string;
};

const PricingCard: React.FC<Props> = ({
  title,
  price,
  oldPrice,
  downpayment,
  description,
  color,
  textColor,
  badge,
}) => {
  const router = useRouter();

  const isPremium = title.toLowerCase().includes("premium");
  const isBasic = title.toLowerCase().includes("basic");

  const handleBook = () => {
    router.push(
      `/book?plan=${encodeURIComponent(title)}&price=${price}&downpayment=${downpayment}`
    );
  };

  const CardContent = (
    <div className="bg-card rounded-[10px] p-6 text-left flex flex-col h-full">
      {/* BADGE */}
      {badge && (
        <div className="mb-3 relative inline-block">
          {isPremium ? (
            <div className="relative inline-block">
              <Crown
                size={26}
                className="absolute -top-4 left-1/2 -translate-x-1/2 text-yellow-400"
              />
              <span className="text-xs px-3 py-1 rounded-full bg-gradient-to-r from-blue-500 to-green-400 text-white">
                Best Value
              </span>
            </div>
          ) : isBasic ? (
            <span className="text-xs px-3 py-1 rounded-full border text-muted">
              {badge}
            </span>
          ) : (
            <span className="text-xs px-3 py-1 rounded-full text-white bg-[rgb(var(--color-accent-green))]">
              {badge}
            </span>
          )}
        </div>
      )}

      {/* TITLE */}
      <h3
        className={`text-lg font-semibold mb-2 ${
          isPremium
            ? "bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent"
            : textColor || "text-main"
        }`}
      >
        {title}
      </h3>

      {/* DESCRIPTION */}
      <p className="text-sm text-muted mb-5">{description}</p>

      {/* FEATURES */}
      <div className="space-y-2 mb-6">
        <CheckItem text="Dust and debris removal" />
        <CheckItem text="Sweeping and basic mopping" />
        <CheckItem text="Surface wiping" />
      </div>

      {/* PRICE */}
      <div className="mb-6 space-y-1">
        <div className="flex justify-between">
          <span className="text-sm text-muted">Total Price</span>
          <div>
            <span className="text-xl font-bold text-main">${price}</span>
            <span className="text-sm text-muted line-through ml-2">
              ${oldPrice}
            </span>
          </div>
        </div>

        <div className="flex justify-between">
          <span className="text-sm text-muted">Downpayment</span>
          <span className="text-sm font-semibold text-[rgb(var(--color-primary))]">
            ${downpayment}
          </span>
        </div>
      </div>

      {/* BUTTON */}
      <div className="mt-auto flex justify-end">
        <CTAButton label="Book Now" onClick={handleBook} />
      </div>
    </div>
  );

  // ⭐ PREMIUM GRADIENT BORDER (BLUE → GREEN)
  if (isPremium) {
    return (
      <div className="p-[1.5px] rounded-xl bg-gradient-to-r from-blue-500 to-green-400 hover-lift h-full">
        {CardContent}
      </div>
    );
  }

  return (
    <div
      className={`
        bg-card rounded-xl p-6 text-left border hover-lift
        flex flex-col h-full
        ${color || "border-[rgb(var(--color-border))]"}
      `}
    >
      {CardContent.props.children}
    </div>
  );
};

export default PricingCard;