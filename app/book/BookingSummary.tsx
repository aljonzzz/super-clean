// BookingSummary.tsx

type Props = {
  plan: string | null;
  price: string | null;
  downpayment: string | null;
};

export default function BookingSummary({
  plan,
  price,
  downpayment,
}: Props) {
  const total = Number(price || 0);
  const dp = Number(downpayment || 0);
  const remaining = total - dp;

  const isPremium = plan?.toLowerCase().includes("premium");
  const isStandard = plan?.toLowerCase().includes("standard");
  const isBasic = plan?.toLowerCase().includes("basic");

  const inner =
    "bg-card rounded-xl p-5 space-y-4 text-main h-full";

  const content = (
    <div className={inner}>
      {/* PLAN */}
      <div>
        <p className="text-muted text-sm">Plan</p>
        <p className="font-semibold text-lg">{plan}</p>
      </div>

      {/* TOTAL */}
      <div>
        <p className="text-muted text-sm">Total Price</p>
        <p className="font-semibold">${total}</p>
      </div>

      {/* DOWNPAYMENT (YELLOW) */}
      <div>
        <p className="text-muted text-sm">Downpayment</p>
        <p className="font-semibold text-yellow-400">${dp}</p>
      </div>

      {/* REMAINING */}
      <div className="border-t border-white/10 pt-4">
        <p className="text-muted text-sm">Remaining Balance</p>

        {/* ADAPTIVE COLOR (NOT BLACK) */}
        <p className="font-bold text-main">${remaining}</p>

        <p className="text-xs text-muted mt-2 leading-relaxed">
          Note: The remaining balance will be paid upfront before the project
          starts.
        </p>
      </div>
    </div>
  );

  // ⭐ PREMIUM (gradient border blue → green)
  if (isPremium) {
    return (
      <div className="p-[1px] rounded-xl bg-gradient-to-r from-blue-500 to-green-400">
        {content}
      </div>
    );
  }

  // 🟢 STANDARD (green border)
  if (isStandard) {
    return (
      <div className="border-2 border-green-500/60 rounded-xl">
        {content}
      </div>
    );
  }

  // ⚪ BASIC (muted border)
  if (isBasic) {
    return (
      <div className="border-2 border-white/50 rounded-xl">
        {content}
      </div>
    );
  }

  // fallback
  return (
    <div className="border-2 border-white/50 rounded-xl">
      {content}
    </div>
  );
}